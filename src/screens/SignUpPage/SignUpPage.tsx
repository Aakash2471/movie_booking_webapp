import { useState, type FormEvent,type ChangeEvent } from "react";
import styles from "./SignUpPage.module.css";
import { loadUsers } from "../../utility/loadData";
import { UserRegistry } from "../../model/UserRegistry";
import { useNavigate } from "react-router-dom";

const SignUpPage = () => {
  const [firstName,setFirstName] = useState<string>('');
  const [lastName,setLastName] = useState<string>('');
  const [email,setEmail] = useState<string>('');
  const [password,setPassword] = useState<string>('');
  const [confirmPassword,setConfirmPassword] = useState<string>('');
  const [isLoading,setIsLoading] = useState<boolean>(false);
  const isEmail = (text: string) => /\S+@\S+\.\S+/.test(text);
  const navigate = useNavigate();


  async function trySignUp(){
    if(isLoading)
        return;
    setIsLoading(true);
    if(firstName&&lastName&&email&&password&&confirmPassword){
        loadUsers;
        if(isEmail(email)){
        const existing = UserRegistry.some((user)=> user.email === email);
        if(!existing){
            const name = firstName+' '+lastName;
            const id = 'uid'+ Math.floor(Math.random()*10000).toString()
            if(password===confirmPassword){
                UserRegistry.push({
                    id: id,
                    name:name,
                    password:password,
                    email:email,
                    bookings:[]
                });
                try{
                    await localStorage.setItem('UserRegistry',JSON.stringify(UserRegistry));
                    navigate('/login')
                }catch(error){
                    alert('Failed to save user data !')
                    }
            }else{
                alert('Password Mismatch')
            }
        }
        else{
            alert('Email already exist')
        }
    }else{
        alert('Enter valid mail id')
    }
    }else{
        alert('Enter all fields')
    }
  setIsLoading(false)
  }
  
  const handleLoginClick = () => {
    navigate('/login');
  };


  return (
    <div className={styles.container}>
      <form  onSubmit={trySignUp}>
        <h2 className={styles.title}>SignUp</h2>
        <div className={styles.inputBox}>
          <input
          type="text"
          placeholder="FirstName"
          value={firstName}
          onChange={(e: ChangeEvent<HTMLInputElement>) =>
            setFirstName(e.target.value)
          }
          />
        </div>
        <div className={styles.inputBox}>
        <input
          type="text"
          placeholder="LastName"
          value={lastName}
          onChange={(e: ChangeEvent<HTMLInputElement>) =>
            setLastName(e.target.value)
          }
          />
        </div>
        <div className={styles.inputBox}> 
          <input
          type="text"
          placeholder="Email"
          value={email}
          onChange={(e: ChangeEvent<HTMLInputElement>) =>
            setEmail(e.target.value)
          }
          />
        </div>
        <div className={styles.inputBox}>
          <input
          type="password"
          placeholder="Create Password"
          value={password}
          onChange={(e: ChangeEvent<HTMLInputElement>) =>
            setPassword(e.target.value)
          }
        />
        </div>
        <div className={styles.inputBox}>
        <input
          type="password"
          placeholder="Confirm Password"
          value={confirmPassword}
          onChange={(e: ChangeEvent<HTMLInputElement>) =>
            setConfirmPassword(e.target.value)
          }
        />
        </div>
        <button type="submit">
          SignUp
        </button>

        <p className={styles.text}>
          Already have an account?{" "}
          <span className={styles.login} onClick={handleLoginClick}>
            Login
          </span>
        </p>
      </form>
    </div>
  );
};

export default SignUpPage;
