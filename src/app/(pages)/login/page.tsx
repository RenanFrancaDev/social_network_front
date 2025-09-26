import Link from "next/link";
import "./login.css";

const LoginPage = () => {
  return (
    <div className="container-login">
      <div>
        <form className="firebook-form" id="login">
          <span>Seja bem vindo ao Firebook!</span>
          <div>
            <input
              type="email"
              name="email"
              placeholder="Digite o seu e-mail"
              required
            />
          </div>
          <div>
            <input
              type="password"
              name="password"
              placeholder="Digite a sua senha"
              required
            />
          </div>
          <Link href="/signin" className="firebook-link">
            <p className="firebook-link">Clique aqui para criar a sua conta</p>
          </Link>
          <button type="submit" className="btn-firebook">
            Login
          </button>
        </form>
      </div>
    </div>
  );
};

export default LoginPage;
