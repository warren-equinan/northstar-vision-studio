"use client";
import { useState, type FormEvent } from 'react';
import { validateContact, type ContactInput, type ContactErrors } from './validation';
import styles from './ContactForm.module.css';
export function ContactForm() {
  const [values,setValues]=useState<ContactInput>({name:'',email:'',message:''});
  const [errors,setErrors]=useState<ContactErrors>({});
  const [submitted,setSubmitted]=useState(false);
  function submit(event:FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors=validateContact(values);setErrors(nextErrors);
    setSubmitted(Object.keys(nextErrors).length===0);
  }
  return <form className={styles.form} onSubmit={submit} noValidate>
    {(['name','email','message'] as const).map(field=>{
      const label={name:'Name',email:'Email',message:'Message'}[field];
      const props={id:field,name:field,value:values[field],required:true,'aria-invalid':!!errors[field],'aria-describedby':errors[field]?`${field}-error`:undefined,onChange:(event:React.ChangeEvent<HTMLInputElement|HTMLTextAreaElement>)=>{setValues(prev=>({...prev,[field]:event.target.value}));setSubmitted(false);}};
      return <div key={field} className={styles.field}><label htmlFor={field}>{label}</label>
        {field==='message'?<textarea {...props} rows={5} maxLength={1000}/>:<input {...props} type={field==='email'?'email':'text'} autoComplete={field}/>}
        {errors[field]&&<span id={`${field}-error`} className={styles.error}>{errors[field]}</span>}
      </div>;
    })}
    <button className="button" type="submit">Submit demo enquiry</button>
    {submitted&&<p role="status" className={styles.success}>Your demo enquiry passed validation. Nothing was sent or stored.</p>}
  </form>;
}
