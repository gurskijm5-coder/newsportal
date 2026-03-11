const darkMode = document.querySelector('#darkMode');
const lightMode = document.querySelector('#lightMode');
const body = document.querySelector('body');
darkMode.addEventListener('click', darkTheme)
function darkTheme(){ 
    body.classList.add('dark-theme')
}
lightMode.addEventListener('click', () => {
  body.classList.remove('dark-theme');
});
