      import { useState } from 'react'
      import {Chatbot} from 'supersimpledev';
      import './ChatInput.css';

      export function ChatInput({chatMessages, setChatMessages}) {
          const [inputText, setInputText] = useState('');
          function saveInputText(event) {
            setInputText(event.target.value);// anytime we change the text here, we svae it up there in inputText , and to do that we shall use the updater function(setInputText) , everytime we change the text, it is going to run the function and saves the text inside input text
          }

          function sendMessage() {
            //console.log(inputText);
            const newChatMessages = [
              ...chatMessages, //copy of the chatMessages array. We copy the current data
              {
                message:inputText , 
                sender: 'user',
                id: crypto.randomUUID()
              }// so here we are regenerating the html. so using the spread operator, we made a copy of the chatMessages array and we added a value at the end of this new array. So the updated function will replace chatMessages with this new array
            ];

            setChatMessages(newChatMessages);

             const response = Chatbot.getResponse(inputText);
            // console.log(response); // Chatbot is from the external library
            setChatMessages([ // so set setChatMessages is not in the chatInput component but in a chatMessages component. To solve that we shall learn 'lifting the State Up'
            // ...chatMessages, //copy of the chatMessages array. We copy the current data  
            ...newChatMessages, 
              {
                message: response, 
                sender: 'robot',
                id: crypto.randomUUID()
              }// so here we are regenerating the html. so using the spread operator, we made a copy of the chatMessages array and we added a value at the end of this new array. So the updated function will replace chatMessages with this new array
            ]);

            setInputText('');
          }
          
          return (// <input />, is the shortcut of this <input> </input>
            <div className="chat-input-container">
              <input 
                placeholder="Send a message to Chatbot"
                size="30" 
                onChange={saveInputText} // we use {} because we want to save a function inside the prop rather than just a string
                value={inputText}
                className="chat-input"
              /> 
              <button
              onClick={sendMessage}
              className="send-button"
              > Send </button>
            </div>
          );
        }
