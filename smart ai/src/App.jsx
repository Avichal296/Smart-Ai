import { useState } from 'react'
import './App.css'
import gptlogo from './assets/chatgpt.svg';
import addbtn from './assets/add-30.png';
import msgicon from './assets/message.svg';
import home from './assets/home.svg';
import saved from './assets/bookmark.svg';
import rocket from './assets/rocket.svg';
import sendbtn from './assets/send.svg';
import usericon from './assets/user-icon.png';
import gptimglogo from './assets/chatgptlogo.svg';
import { sendmsgToOpenAi } from './openai';




function App() {
  const [input,setinput]=useState("");
  const handlesend = async()=>{
    const res = await sendmsgToOpenAi(input);
    console.log(res);
  }
  
  return (
    <>
      <div className="app">
        <div className="sidebar">
          <div className="upperpart">
            <div className="uppersidetop"> <img src={gptlogo} alt="logo" className='logo' /><span className="brand">Smart Ai</span></div>
            <button className='midbtn'><img src={addbtn} alt="new chat" className="add" />New chat</button>
            <div className="uppersidebottom">
              <button className="query"><img src={msgicon} alt="query" />What is programming ? </button>
              <button className="query"><img src={msgicon} alt="query" />How to use an Api ? </button>
            </div>
          </div>
          <div className="lowerpart">
                  <div className="listitems"><img src={home} alt="home" className='listitemsimg' />Home</div>
                  <div className="listitems"><img src={saved} alt="saved" className='listitemsimg' />Saved</div>
                  <div className="listitems"><img src={rocket} alt="upgrade" className='listitemsimg' />Upgrade to pro</div>
          </div>

        </div>
        <div className="main">
              <div className="chats">
                <div className="chat">
                <img src={usericon}  alt="" className='chatimg' />Lorem ipsum dolor sit, amet consectetur adipisicing elit. Aut excepturi placeat vel commodi optio tempora quibusdam ea esse fugit sint. Consequatur adipisci accusamus, sed laudantium veritatis fugit incidunt mollitia quam.
                </div>
                         
              </div>
              <div className="chats">
                        <div className="chat">
                        <img src={gptimglogo}  alt="" className='chatimg bot' />Lorem, ipsum dolor sit amet consectetur adipisicing elit. Suscipit id dolore odio nobis dolorum officia dolores ducimus optio explicabo debitis culpa, ipsa at harum iure quibusdam architecto molestias consectetur nulla quidem error! Ipsa, veniam repudiandae. Officia pariatur voluptas explicabo saepe ad porro tempora dolores ullam iste itaque! Accusantium ea nemo quas suscipit voluptatum quisquam aliquid consectetur? Dicta itaque pariatur sunt vitae praesentium laboriosam commodi? Eius asperiores unde fugit soluta natus inventore et quidem quae, doloremque error quis voluptatibus voluptatem animi fuga odit? Ad est beatae tempore eos ipsum, quaerat aspernatur, velit vel cum culpa recusandae pariatur a. Esse, ullam sapiente.
                        </div>
              </div>
              <div className="chatfooter">
                <div className="inp">
                  <input type="text"  placeholder='send a message' value={input} onChange={(e)=>{setinput(e.target.value)}} /><button className="send" onClick={handlesend}><img src={sendbtn} alt="send" /></button>
                </div>
                <p>Smart Ai may produce inaccurate information about the people ,places or facts.Smart Ai August 20 version. </p>
              </div>
        </div>
      </div>
        
    </>
  )
}
 
export default App
