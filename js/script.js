// 页面加载完成后进行
window.onload = function(){
    console.log("网站加载完成");

    // 初始化所有功能
    // 初始化加载动画
    initLoader();
    // 初始化滚动动画
    initScrollAnimation();
    // 初始化技能条动画
    initSkillBars();
    // 初始化导航功能
    initNavigation();
    // 初始化表单功能
    initContactForm();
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
// 加载动画
function initLoader(){
    var loader = document.getElementById('page-loader');
    if (!loader) return;
    setTimeout(function(){
        loader.style.opacity = '0';
        loader.style.visibility = 'hidden';
    }, 500);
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
        rect.top < (window.innerHeight || document.documentElement.clientHeight) &&
        rect.bottom > 0
    );
}

// 技能进度条功能
function initSkillBars(){
    // 获取所有技能进度条
    var skillBars = document.querySelectorAll('.skill-progress');

    // 监听滚动事件
    window.addEventListener('scroll',function(){
        // 遍历所有技能条
        for(var i = 0; i<skillBars.length;i++){
            var bar = skillBars[i];
            var parent = bar.parentElement;// 获取父元素

        // 检查技能条是否在视口中
            if (isInViewport(parent)){
                // 获取data-progress属性的值(进度百分比)
                var progress = bar.getAttribute('data-progress');

                // 设置宽度为对应的百分比
                bar.style.width = progress + '%';
            }
        }
    });
}

// 导航功能
function initNavigation(){
    // 获取所有链接导航
    var navLinks = document.querySelectorAll('nav a');

    // 给每个链接添加点击事件
    for(var i = 0; i < navLinks.length; i++){
        navLinks[i].onclick = function(e) {
            e.preventDefault(); // 阻止默认跳转行为

            // 获取链接的href属性值(比如"#about")
            var targetId = this.getAttribute('href');

            // 去掉#号，获取id名(比如"about")
            targetId = targetId.substring(1);

            // 获取对应的元素
            var targetElement = document.getElementById(targetId);

            // 如果找到了元素
            if (targetElement){
                // 平滑滚动到该元素
                targetElement.scrollIntoView({
                    behavior:'smooth', // 平滑滚动
                    block:'start' // 滚动到元素顶部
                });
            }
        };
    }
}

// 表单功能
function initContactForm(){
    var form = document.getElementById('messageForm');
    if (!form) return;
    form.onsubmit = function(e) {
        e.preventDefault();
        var name = document.getElementById('name').value;
        var email = document.getElementById('email').value;
        var message = document.getElementById('message').value;
        if (name && email && message) {
            alert('感谢你的留言！\n\n姓名:' + name + '\n邮箱:' + email);
            form.reset();
        } else {
            alert('请填写所有字段！');
        }
    };
}
// 随机数生成器
function getRandomNumber(min,max){
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

// 延迟执行
function delay(ms){
    return new Promise(resolve => setTimeout(resolve,ms));
}