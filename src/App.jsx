import React, { use } from 'react';
import axios from 'axios';
import { useState, useEffect } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';

const App = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
      axios.get('https://api.github.com/users')
      .then(Response=>{
          setUsers(Response.data);
          setLoading(false);
      })
      .catch(error=>{
          console.log(error);
          setLoading(false);
      })
  },[])

  if(loading){
      return <h1 className='text-center'>Loading...</h1>
  }
  console.log(users);

  return (
    <>
      <h1 className='text-center mt-3'>Git Hub User Api Test</h1>
      <div className="container">
        <div className="row">
          {users.map((user) => 
          <div key={user.id} className="col-lg-4">
              <div className="card">
                <div className="card-title">
                  <img style={{width: 350}} src={user.avatar_url} alt="" />
                  <h3 className='text-center mt-3'>{user.login}</h3>
                  <a className='btn btn-primary ms-3' href={user.url}>Viw Profile</a>
                </div>
              </div>
          </div>

          )}

        </div>
      </div>
    </>
  )
}
export default App