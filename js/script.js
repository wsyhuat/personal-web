// 页面加载完成后进行
window.onload = function(){
    console.log("网站加载完成");

    // 初始化所有功能
    initNavigation();
    initScrollAnimation();
    initSkillBars();
};

// 导航栏功能
function initNavigation(){
    // 获取所有导航链接
    var navLinks = document.querySelectorAll('nav a');

    // 给每个链接添加点击事件
    for(var i = 0; i < navLinks.length;i++)
    {
        navLinks[i].onclick = function(e){
            e.preventDefault();
            
            // 获取目标区域id
            var targetid = this.getAttribute('href').substring(1);

            var targetSection = document.getElementById(targetid);

            // 平滑滚动到目标区域
            targetSection.scrollIntoView({behavior:'smooth'}); // 平滑滚动效果

            console.log("点击了 : " + targetid);

        };
    }
        
}

// 滚动动画功能
function initScrollAnimation(){

    // 获取所有需要动画的元素
    var animatedElements = document.querySelectorAll('section');

    // 初始设置，把元素藏起来
    for (var i = 0; i < animatedElements.length; i++) {
        animatedElements[i].style.opacity = '0';
        animatedElements[i].style.transform = 'translateY(50px)';
        animatedElements[i].style.transition = 'all 0.6s ease';
    }

    // 监听滚动事件
    window.onscroll = function(){
        for (var i = 0; i <animatedElements.length;i++){
            var element = animatedElements[i];

            // 检查元素是否在视口中
            if (isInViewport(element)){
                element.style.opacity = '1';
                element.style.transform = 'translateY(0)';
            }
        }
    };

    // 触发一次滚动检查(让收评内容显示)

    window.dispatchEvent(new Event('scroll'));
}

// 判断元素是否在视口中
function isInViewport(element){
    var rect = element.getBoundingClientRect();
    return (
        rect.top >= 0 &&
        rect.left >= 0 &&
        rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
        rect.right <= (window.innerWidth || document.documentElement.clientWidth)
    );

}

// 技能进度条功能
function initSkillBars(){
    // 这个功能添加技能条时再完善
    console.log("技能条功能待实现");
}

// 工具函数

// 随机数生成器
function getRandomNumber(min,max){
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

// 延迟执行
function delay(ms){
    return new Promise(resolve => setTimeout(resolve,ms));
}