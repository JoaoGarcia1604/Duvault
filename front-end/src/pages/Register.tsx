import Logo from "../components/Logo";

export default function Register() {
  return (
    <main>

        <Logo/>

        <form className="register-box">
            <h2>Cadastre-se</h2>
            <div className="register-field-box">
                <div className="register-field">
                    <label htmlFor="name">Nome</label>
                    <input
                    type="text"
                    id="name"
                    name="name"
                    placeholder="Digite seu nome"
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
                    required                                        
                    />
                </div><div className="register-field">
                    <label htmlFor="password">Senha</label>
                    <input
                    type="password"
                    id="password"
                    name="password"
                    placeholder="Digite sua senha" 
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

