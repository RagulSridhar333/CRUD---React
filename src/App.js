import { useEffect, useState } from 'react';
import "@blueprintjs/core/lib/css/blueprint.css";
import "@blueprintjs/icons/lib/css/blueprint-icons.css";
import { Toaster, EditableText} from '@blueprintjs/core';
const Apptoast = Toaster.create({
  position:"top"
})
function App() {

  const [users , setUsers] = useState([]);

  const [newName , setNewName] = useState("");
  const [newEmail , setNewEmail] = useState("");
  const [newWebsite , setWebsite] = useState("");


  useEffect(() =>{
    fetch('https://jsonplaceholder.typicode.com/users')
    .then((response)=>{
      return response.json()
    })
    .then((json)=>{
      return setUsers(json)
    })
  },[]);

  function addUser(){
    const name = newName.trim();
    const email = newEmail.trim();
    const website = newWebsite.trim();

    if(name && website && email){
      fetch('https://jsonplaceholder.typicode.com/users',
        {
             method:"POST",
             body:JSON.stringify({
              name,
              email,
              website
             }),
             headers:{
                "content-Type": "application/json; charset=UTF-8"
             }
        }
      ).then(response=> response.json())
       .then(data=>{
            setUsers([...users , data]);
            setNewEmail("");
            setNewName("");
            setWebsite("");
            Apptoast.show({
              message:"User added successfully ",
              intent:"success",
              timeout:2000
            })

      }
    )
    }
  }

function onChangeHandle(id, key, value) {
  setUsers(users =>
    users.map(user =>
      user.id === id ? { ...user, [key]: value } : user
    )
  );
}


  function updateUser(id){
    const user = users.find((user => user.id === id));
       fetch(`https://jsonplaceholder.typicode.com/users/${id}`,
        {
             method:"PUT",
             body:JSON.stringify(user),
             headers:{
                "content-Type": "application/json; charset=UTF-8"
             }
        }
      ).then(response=> response.json())
       .then(data=>{
             Apptoast.show({
              message:"User updated successfully ",
              intent:"success",
              timeout:2000
            })
      }
    )
  }

  function deleteUser(id){
     fetch(`https://jsonplaceholder.typicode.com/users/${id}`,
        {
             method:"DELETE",
            
        }
      ).then(()=> {
        const updatedUsers = users.filter(user => user.id !== id);
        setUsers(updatedUsers);
           Apptoast.show({
              message:"User deleted successfully ",
              intent:"success",
              timeout:2000
            })
  })
  } 

  return (
    <div className="App">
        <table >
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Website</th>
            <th>Action</th>
          </tr>
        </thead>  
        
        <tbody>
  {users.map(user => (
    <tr key={user.id}>
      <td>{user.id}</td>
      <td>
        <EditableText
          value={user.name}
          onChange={(newValue) => onChangeHandle(user.id, 'name', newValue)}
        />
      </td>
      <td>
        <EditableText
          value={user.email}
          onChange={(newValue) => onChangeHandle(user.id, 'email', newValue)}
        />
      </td>
      <td>
        <EditableText
          value={user.website}
          onChange={(newValue) => onChangeHandle(user.id, 'website', newValue)}
        />
      </td>
      <td>
        <button onClick={() => updateUser(user.id)}>Update</button>
        <button onClick={() => deleteUser(user.id)}>Delete</button>
      </td>
    </tr>
  ))}
</tbody>

        
        <tfoot>
          <tr>
            <td></td>
            <td> <input type='text' value={newName} onChange={(e)=> setNewName(e.target.value)} placeholder='Enter a Name'/> </td>
            <td> <input type='text' value={newEmail} onChange={(e)=> setNewEmail(e.target.value)} placeholder='Enter a Email'/> </td>
            <td> <input type='text' value={newWebsite} onChange={(e)=> setWebsite(e.target.value)} placeholder='Enter a Website'/> </td>
            <td><button onClick={addUser}>Add User</button></td>
          </tr>
        </tfoot>
      </table>
    </div>
  );
}

export default App;
