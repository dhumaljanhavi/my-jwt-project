document.getElementById('signupForm').addEventListener('submit',async(e)=>{
    e.preventDefault()

    const username=document.getElementById('username').value
    const email=document.getElementById('email').value
    const password=document.getElementById('password').value
    const messageDiv=document.getElementById('message')


    try {
        const response=await fetch('/api/signup',{
            method:'POST',
            headers:{
                'Content-Type':'application/json'
            },
            body:JSON.stringify({username,email,password})
        })
        const data=await response.json()

        if(response.ok){
            localStorage.setItem('toekn',data.token)
            localStorage.setItem('user',JSON.stringify(data.user))

            showMessage('Account created successfully! Redirecting.....','success')

            setTimeout(() => {
                window.location.href='/dashboard'
            }, 1500);
        }
        else{
            showMessage(data.error,'error')
        }

    } catch (error) {
            showMessage('An error occuured','error')
    }
})

function showMessage(message,type){
    const messageDiv=document.getElementById('message')
    messageDiv.textContent=message
    messageDiv.className=`message ${type}`
    messageDiv.style.display='block'

    setTimeout(() => {
        messageDiv.style.display='none'
    }, 5000);
}