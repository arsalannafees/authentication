
const supabaseUrl = 'https://mpvlyhexjuryszszpucy.supabase.co'
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im1wdmx5aGV4anVyeXN6c3pwdWN5Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTQzODU5MDYsImV4cCI6MjA2OTk2MTkwNn0.n-fd5qmu9MUdxMZEGf5L8Wzm1PJUPjaJtSkDgQnBF6Y'
const supabase = window.supabase.createClient(supabaseUrl, supabaseKey)

let email = document.getElementById("s-email")
let password = document.getElementById("s-pass")
let btn = document.getElementById("s-btn")

if (btn) {
    btn.addEventListener('click', async () => {
        const { data, error } = await supabase.auth.signUp({
            email: email.value,
            password: password.value,
        })
        if (error) {
            console.error("SignUp Error:", error.message)
        } else {
            console.log("SignUp Success:", data)
            window.location.href = './login.html'
        }
    })

}

// Login Section 


document.querySelector("#l-btn").addEventListener('click', async () => {
        let email = document.getElementById("l-email").value
        let password = document.getElementById("l-pass").value
        const { data, error } = await supabase.auth.signInWithPassword({
            email,password
        })
        if (error) {
            console.error("Login Error:", error.message)
        } else {
            console.log("Login Success:", data)
            window.location.href = './dektop.html'
        }

    })





