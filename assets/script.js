        openMenu.addEventListener ('click', ()=> {
            menu.style.display = 'flex'

            menu.style.right = (menu.offsetWidth * -1) +'px'

            openMenu.style.display = 'none'

            setTimeout(() => {
                menu.style.opacity = '1'

                menu.style.right = '0'
            })
        })

        closeMenu.addEventListener ('Click', () => {
            menu.style.opacity = '0'

            menu.style.right =(menu.offsetWidth * -1) + 'px'

            setTimeout(() => {
                menu.removeAttribute('style')
            }, 200)
            openMenu.removeAttribute('style')
        })