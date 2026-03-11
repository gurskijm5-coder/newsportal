const commentsForm = document.querySelector(".comment-form")
const commentList = document.querySelector(".comment-list")
const submitButton = document.querySelector(".submit-button")
console.log(commentsForm)
console.log(commentList)
console.log(submitButton)
commentsForm.addEventListener("submit", function(event){
    event.preventDefault()
    const commentForm = event.target.commentField.value
    console.log(commentForm)

    
     if (commentForm === ""){
        alert("Ви неможете залишити пустий коментар")
        return
     }

    const newComment = document.createElement("li")
    newComment.textContent = commentForm;
    newComment.classList.add("user-comment")
    console.log(newComment)

    commentList.append(newComment) 

    event.target.reset()
    
})
