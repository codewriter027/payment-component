const check = document.getElementById('check');
var basic = document.getElementById('basic');
var pro = document.getElementById('professional');
var master = document.getElementById('master');

check.addEventListener('change', () => {
    if (check.checked) {
        basic.innerText = '$19.99';
        pro.innerText = '$24.99';
        master.innerText = '$39.99';
    } else {
        basic.innerText = '$199.99';
        pro.innerText = '$249.99';
        master.innerText = '$399.99';
    }
});