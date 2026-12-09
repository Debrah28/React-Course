import { useState} from 'react';
import {ChatInput} from './components/ChatInput';
import { ChatMessage} from './components/ChatMessage';
import ChatMessages from './components/ChatMessages';
import './App.css'

        function App() {
          const [chatMessages, setChatMessages] = useState([{
             message:'hello chatbot' , 
             sender: 'user',
             id: 'id1'
          }, {
            message:'Hello! How can I help you?' , 
             sender: 'robot',
             id: 'id2'
          }, {
            message:'can you get me todays date?' , 
             sender: 'user',
             id: 'id3'
          }, {
            message:'Today is November 20' , 
             sender: 'robot'
             ,
             id: 'id4'
          }]);
          //const [chatMessages, setChatMessages] = array;
          //const chatMessages = array[0]; // the current data
          //const setChatMessages = array[1];// this is the updater function 
     

          return (// below is our jsx, the html
            <div className="app-container">
             <ChatMessages 
              chatMessages= {chatMessages}
             setChatMessages={setChatMessages}
             />
             <ChatInput 
             chatMessages= {chatMessages}
             setChatMessages={setChatMessages}
             />
        
            </div>// ChatMessage components
          );
        }

export default App
