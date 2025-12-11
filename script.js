document.addEventListener('DOMContentLoaded', () => {
    // 移动端导航切换
    const burger = document.querySelector('.burger');
    const nav = document.querySelector('.nav-links');
    const navLinks = document.querySelectorAll('.nav-links li');

    burger.addEventListener('click', () => {
        // Toggle Nav
        nav.classList.toggle('nav-active');

        // Burger Animation
        burger.classList.toggle('toggle');
    });

    // 点击链接后关闭菜单
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            nav.classList.remove('nav-active');
            burger.classList.remove('toggle');
        });
    });

    // 表单提交处理
    const bookingForm = document.getElementById('bookingForm');
    if (bookingForm) {
        bookingForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // 获取表单数据（这里只是模拟）
            const name = document.getElementById('name').value;
            const petType = document.getElementById('pet-type').options[document.getElementById('pet-type').selectedIndex].text;
            const service = document.getElementById('service').options[document.getElementById('service').selectedIndex].text;
            const date = document.getElementById('date').value;

            // 简单的验证提示
            if(name && date) {
                alert(`预约成功！\n\n亲爱的 ${name}，我们已收到您的预约。\n宠物：${petType}\n服务：${service}\n时间：${date}\n\n稍后会有客服与您电话确认，请保持通话畅通！`);
                bookingForm.reset();
            } else {
                alert('请填写完整信息哦~');
            }
        });
    }

    // 滚动动画 (Intersection Observer)
    const observerOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('appear');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // 为卡片和特性添加动画类
    document.querySelectorAll('.card, .feature-item, .gallery img').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
        observer.observe(el);
    });

    // 注入CSS类用于动画
    const style = document.createElement('style');
    style.innerHTML = `
        .appear {
            opacity: 1 !important;
            transform: translateY(0) !important;
        }
        
        /* Burger Animation Styles */
        .toggle .line1 {
            transform: rotate(-45deg) translate(-5px, 6px);
        }
        .toggle .line2 {
            opacity: 0;
        }
        .toggle .line3 {
            transform: rotate(45deg) translate(-5px, -6px);
        }
    `;
    document.head.appendChild(style);
});
