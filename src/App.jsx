import { useState } from 'react'
import './App.css'
import emailjs from "@emailjs/browser"

function App() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')

  function sendEmail(e) {
    e.preventDefault()

    if (name === "" || email === "" || message === "") {
      alert("Preencha todos os campos!")
      return
    }

    const templateParams = {
      from_name: name,
      message: message,
      email: email
    }

    emailjs.send("service_99lg1yu", "template_vsmdblf", templateParams, "-lTdYoQih2MiMnRzS")
      .then((response) => {
        console.log("email enviado com sucesso", response.status, response.text);
        setName("")
        setEmail("")
        setMessage("")
        
      }, (err) => { 
        console.log("ERRO: ", err);
        
      })

    
  }

  return (
    <>
      <div className='container'>
        <h1 className='title'>Contato</h1>
        
        <form className='form' onSubmit={sendEmail}>
          <input type="text"
            className=''
            placeholder='Digite seu nome'
            onChange={(e) => setName(e.target.value) }
            value={name}
          />

          <input type="text"
            className=''
            placeholder='Digite seu email'
            onChange={(e) => setEmail(e.target.value) }
            value={email}
          />

          <input type="text"
            className='textarea'
            placeholder='Digite sua mensagem...'
            onChange={(e) => setMessage(e.target.value) }
            value={message}
          />

          <input type="submit" className='button' value="Enviar" />
        </form>
      </div>
      
    </>
  )
}

export default App
