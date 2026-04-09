document.addEventListener('DOMContentLoaded', function() {
    const produtosLink = document.querySelector('#menu > li:nth-child(2) > a');
    const submenu = document.getElementById('submenu');
    submenu.style.display = 'none';

    produtosLink.addEventListener('click', function(e) {
        e.preventDefault();
        submenu.style.display = submenu.style.display === 'block' ? 'none' : 'block';
    });

    document.addEventListener('click', function(e) {
        if (!produtosLink.contains(e.target) && !submenu.contains(e.target)) {
            submenu.style.display = 'none';
        }
    });
});