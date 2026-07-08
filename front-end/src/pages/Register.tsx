import Logo from "../components/Logo";
import { useState } from "react";

export default function Register() {

    const[name, setName] = useState("");
    const[email, setEmail] = useState("");
    const[password, setPassword] = useState("");
    const[confirmPassword, setConfirmPassword] = useState("");

    function handleRegister(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault();

        console.log({
            name,
            email,
            password,
            confirmPassword,
        });
    }

  return (
    <main>

        <Logo/>

        <form className="register-box" onSubmit={handleRegister}>
            <h2>Cadastre-se</h2>
            <div className="register-field-box">
                <div className="register-field">
                    <label htmlFor="name">Nome</label>
                    <input
                    type="text"
                    id="name"
                    name="name"
                    placeholder="Digite seu nome"
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    required                                           
                    />
                </div>
                <div className="register-field">
                    <label htmlFor="email">Email</label>
                    <input
                    type="email"
                    id="email"
                    name="email"
                    placeholder="Digite seu email"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}   
                    required                                        
                    />
                </div><div className="register-field">
                    <label htmlFor="password">Senha</label>
                    <input
                    type="password"
                    id="password"
                    name="password"
                    placeholder="Digite sua senha"
                    value={password}
                    onChange={(event) => setPassword(event.target.value)} 
                    required                                         
                    />
                </div>
                <div className="register-field">
                    <label htmlFor="confirmPassword">Confirmar Senha</label>
                    <input
                    type="password"
                    id="confirmPassword"
                    name="confirmPassword"
                    placeholder="Confirme sua senha"
                    value={confirmPassword}
                    onChange={(event) => setConfirmPassword(event.target.value)}    
                    required                                       
                    />
                </div>
            </div>

            <button type="submit">
                Criar Conta
            </button>

            <button type="button">
                Continuar com Google
            </button>

            <p>
                Já possui uma conta? <a href="/login">Entrar</a>
            </p>

        </form>

    </main>
  );
}

