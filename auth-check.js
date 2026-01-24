// 权限检查脚本
(function() {
    const VALID_CODES = ['handsomeng'];
    const access = localStorage.getItem('guitarStudioAccess');
    
    if (!access || !VALID_CODES.includes(access)) {
        // 无权限，跳转到兑换码页面
        window.location.href = 'redeem.html';
    }
})();
