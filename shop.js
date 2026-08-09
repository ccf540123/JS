const list = document.querySelector('ul')
const input = document.querySelector('input')
const btn  = document.querySelector('button')

btn.addEventListener('click' , addListItem)

function addListItem(event){
    event.preventDefault()
    const itemText = input.value
    input.value = ""

    const listItem = document.createElement('li')
    const spanText= document.createElement('span')
    const newButton = document.createElement('button')
    spanText.textContent = itemText
    newButton.textContent = 'Delete'
    listItem.appendChild(spanText)
    listItem.appendChild(newButton)


    list.appendChild(listItem)

    newButton.addEventListener('click' , () =>{
        list.removeChild(listItem)
    })
    input.focus()
}