import { useContext, useState, type ChangeEvent, type FormEvent } from "react";
import styles from './LoginPage.module.css'
import { loadUsers } from "../../utility/loadData";
import { UserRegistry } from "../../model/UserRegistry";
import { CurrentUserContext } from "../../App";
import { useNavigate } from "react-router-dom";
const LoginPage = ()=>{
  
  const [loginUserName,setLoginUserName] = useState<string>('');
  const [loginEmailId,setLoginEmailId] = useState<string>('');
  const [loginPassword,setLoginPassword] = useState<string>('');
//   const [seePassword,setSeePassword] = useState<boolean>(false)
  const {auth,setAuth} = useContext(CurrentUserContext);
  const navigate = useNavigate();
 async function tryLogin(){
    await loadUsers();
    const isValidUser = UserRegistry.find((user)=> (user.name===loginUserName || user.email===loginEmailId) && user.password===loginPassword)
    if (isValidUser) {
        setAuth({currentUser:isValidUser,isLoggedIn:true});
    } else {
        alert('Credentials Mismatch')
            setLoginUserName('');
            setLoginEmailId('');
            setLoginPassword('');
    }
}

  const handleSignupClick = () => {
    navigate('/signup');
  };

   

  return (
    <div className={styles.container}>
      <form  onSubmit={tryLogin}>
        <h2 className={styles.title}>Login</h2>
      
      <div className={styles.inputBox}>
        <input
          type="text"
          placeholder="Username"
          value={loginUserName}
          onChange={(e: ChangeEvent<HTMLInputElement>) =>
            setLoginUserName(e.target.value)
          }
          />
      </div>

          <p>OR</p>
        <div className={styles.inputBox}>
          <input
          type="text"
          placeholder="Email"
          value={loginEmailId}
          onChange={(e: ChangeEvent<HTMLInputElement>) =>
            setLoginEmailId(e.target.value)
          }
          />
        </div>
          
        <div className={styles.inputBox}>
        <input
          type="password"
          placeholder="Password"
          value={loginPassword}
          onChange={(e: ChangeEvent<HTMLInputElement>) =>
            setLoginPassword(e.target.value)
          }
        />
        </div>

        <button type="submit">
          Login
        </button>

        <p className={styles.text}>
          Don&apos;t have an account?{" "}
          <span className={styles.signup} onClick={handleSignupClick}>
            Sign Up
          </span>
        </p>
      </form>
    </div>
  );
}

export default LoginPage;