/* 历史人物轨迹生成网站 - 交互脚本 */

// DOM加载完成后执行
document.addEventListener('DOMContentLoaded', function() {
    // 初始化功能
    initSearchBox();
    initMobileMenu();
    initFeatureCards();
    initSmoothScrolling();
    
    console.log('历史人物轨迹网站已加载！');
});

// 搜索框功能
function initSearchBox() {
    const searchInput = document.querySelector('.search-box input');
    const searchButton = document.querySelector('.search-btn');
    
    if (!searchInput || !searchButton) return;
    
    // 搜索按钮点击事件
    searchButton.addEventListener('click', function() {
        const query = searchInput.value.trim();
        if (query) {
            performSearch(query);
        } else {
            showSearchError('请输入历史人物姓名');
        }
    });
    
    // 输入框回车事件
    searchInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            const query = searchInput.value.trim();
            if (query) {
                performSearch(query);
            } else {
                showSearchError('请输入历史人物姓名');
            }
        }
    });
    
    // 输入框获得焦点时清空错误状态
    searchInput.addEventListener('focus', function() {
        clearSearchError();
    });
}

// 执行搜索
function performSearch(query) {
    console.log('正在搜索:', query);
    
    // 显示加载状态
    const searchButton = document.querySelector('.search-btn');
    const originalText = searchButton.innerHTML;
    searchButton.innerHTML = '<i class="fas fa-spinner fa-spin"></i> 生成中...';
    searchButton.disabled = true;
    
    // 模拟API调用延迟
    setTimeout(() => {
        // 恢复按钮状态
        searchButton.innerHTML = originalText;
        searchButton.disabled = false;
        
        // 显示成功消息
        showSearchSuccess(`正在为 "${query}" 生成时间轴...`);
        
        // 在实际应用中，这里会调用API并重定向到结果页面
        // window.location.href = `/timeline/${encodeURIComponent(query)}`;
        
    }, 1500);
}

// 显示搜索错误
function showSearchError(message) {
    clearSearchError();
    
    const searchBox = document.querySelector('.search-box');
    const errorDiv = document.createElement('div');
    errorDiv.className = 'search-error';
    errorDiv.innerHTML = `<i class="fas fa-exclamation-circle"></i> ${message}`;
    errorDiv.style.cssText = `
        color: #E34234;
        font-size: 14px;
        margin-top: 8px;
        display: flex;
        align-items: center;
        gap: 8px;
    `;
    
    searchBox.appendChild(errorDiv);
    
    // 输入框添加错误样式
    const searchInput = document.querySelector('.search-box input');
    searchInput.style.borderColor = '#E34234';
}

// 显示搜索成功
function showSearchSuccess(message) {
    clearSearchError();
    
    const searchBox = document.querySelector('.search-box');
    const successDiv = document.createElement('div');
    successDiv.className = 'search-success';
    successDiv.innerHTML = `<i class="fas fa-check-circle"></i> ${message}`;
    successDiv.style.cssText = `
        color: #1E5F8B;
        font-size: 14px;
        margin-top: 8px;
        display: flex;
        align-items: center;
        gap: 8px;
    `;
    
    searchBox.appendChild(successDiv);
    
    // 3秒后消失
    setTimeout(() => {
        if (successDiv.parentNode) {
            successDiv.style.opacity = '0';
            successDiv.style.transition = 'opacity 0.3s';
            setTimeout(() => {
                if (successDiv.parentNode) {
                    successDiv.parentNode.removeChild(successDiv);
                }
            }, 300);
        }
    }, 3000);
}

// 清除错误状态
function clearSearchError() {
    const searchError = document.querySelector('.search-error');
    const searchSuccess = document.querySelector('.search-success');
    
    if (searchError) searchError.remove();
    if (searchSuccess) searchSuccess.remove();
    
    // 恢复输入框样式
    const searchInput = document.querySelector('.search-box input');
    if (searchInput) {
        searchInput.style.borderColor = '';
    }
}

// 移动端菜单切换
function initMobileMenu() {
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');
    
    if (!menuToggle || !navLinks) return;
    
    menuToggle.addEventListener('click', function() {
        const isVisible = navLinks.style.display === 'flex';
        
        if (isVisible) {
            navLinks.style.display = 'none';
            menuToggle.innerHTML = '<i class="fas fa-bars"></i>';
        } else {
            navLinks.style.display = 'flex';
            navLinks.style.flexDirection = 'column';
            navLinks.style.position = 'absolute';
            navLinks.style.top = '100%';
            navLinks.style.left = '0';
            navLinks.style.right = '0';
            navLinks.style.backgroundColor = 'white';
            navLinks.style.padding = 'var(--space-lg)';
            navLinks.style.boxShadow = 'var(--shadow-md)';
            navLinks.style.gap = 'var(--space-lg)';
            menuToggle.innerHTML = '<i class="fas fa-times"></i>';
        }
    });
    
    // 点击菜单项后关闭菜单（移动端）
    navLinks.addEventListener('click', function(e) {
        if (e.target.tagName === 'A' && window.innerWidth <= 768) {
            navLinks.style.display = 'none';
            menuToggle.innerHTML = '<i class="fas fa-bars"></i>';
        }
    });
}

// 特性卡片交互
function initFeatureCards() {
    const featureCards = document.querySelectorAll('.feature-card');
    
    featureCards.forEach(card => {
        // 点击卡片显示详细信息
        card.addEventListener('click', function() {
            // 在实际应用中，这里可能会打开模态框或跳转到详情页
            console.log('点击了特性卡片:', this.querySelector('h3').textContent);
        });
        
        // 键盘导航支持
        card.addEventListener('keypress', function(e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                this.click();
            }
        });
        
        // 设置tabindex以便键盘访问
        card.setAttribute('tabindex', '0');
    });
}

// 平滑滚动
function initSmoothScrolling() {
    const navLinks = document.querySelectorAll('.nav-links a[href^="#"]');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            // 如果是页面内锚点链接
            if (href !== '#' && href.startsWith('#')) {
                e.preventDefault();
                const targetId = href.substring(1);
                const targetElement = document.getElementById(targetId);
                
                if (targetElement) {
                    window.scrollTo({
                        top: targetElement.offsetTop - 80,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });
}

// 窗口大小变化时调整菜单
window.addEventListener('resize', function() {
    const navLinks = document.querySelector('.nav-links');
    const menuToggle = document.querySelector('.menu-toggle');
    
    if (window.innerWidth > 768 && navLinks) {
        navLinks.style.display = 'flex';
        navLinks.style.flexDirection = 'row';
        navLinks.style.position = 'static';
        navLinks.style.backgroundColor = 'transparent';
        navLinks.style.padding = '0';
        navLinks.style.boxShadow = 'none';
        
        if (menuToggle) {
            menuToggle.innerHTML = '<i class="fas fa-bars"></i>';
        }
    } else if (window.innerWidth <= 768 && navLinks) {
        navLinks.style.display = 'none';
    }
});

// 示例人物搜索建议
const exampleFigures = [
    'Albert Einstein',
    'Cleopatra',
    'Winston Churchill',
    'Marie Curie',
    'Leonardo da Vinci',
    'Nelson Mandela',
    'Queen Elizabeth I',
    'Isaac Newton'
];

// 随机显示一个示例人物
function showRandomExample() {
    const searchInput = document.querySelector('.search-box input');
    if (searchInput) {
        const randomIndex = Math.floor(Math.random() * exampleFigures.length);
        searchInput.placeholder = `例如: ${exampleFigures[randomIndex]}`;
    }
}

// 页面加载时显示随机示例
showRandomExample();