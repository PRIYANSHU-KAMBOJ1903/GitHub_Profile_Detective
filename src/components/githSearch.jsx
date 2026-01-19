import React, { useState } from 'react'
import axios from "axios";
const githSearch = () => {
    const[username,setUsername]=useState('');
    const[profile,setProfile]=useState(null)
    const[error,seTError]=useState(null);
   async function handleSubmit(e){
        e.preventDefault();
        try{
            const response=await axios.get(`https://api.github.com/users/${username}`);
            setProfile(response.data);
            seTError(null);
            // console.log(profile);

        }catch(error){
            setProfile(null);
            seTError('User Not Found');
        }


    }
  return (
    <div className='main-container'>
        <h1>GithHub Profile Detective</h1>
        <div className="serch-engine">
            <form action="" onSubmit={handleSubmit}>
                <input type="text" name="" id="" placeholder='Enter Github Username ...' value={username} onChange={(e)=>setUsername(e.target.value)}/>
                <button className='button' >Search</button>
            </form>
        </div>
        <div className="display">
            {error&&<p className='error-message'>{error}</p>}
            {profile&&(<>
            <div className="profile-container">
                <div className="profile-contant">
                    <div className="profile-img">
                        <img src={profile.avatar_url} alt="" className='Profile-avatar'/>
                    </div>
                    <div className="profile-detail">
                        <div className="profile-des">
                            <h2>{profile.name}</h2>
                            <p>Joined: {new Date(profile.created_at).toLocaleDateString()}</p>
                        </div>
                        <div className="bio">
                            <a href={profile.html_url}>@{profile.login}</a>
                            <p>{profile.bio}</p>
                        </div>
                        <div className="profile-status">
                              <p className='profile-repos'>Repositories<br/><span className='stats'>{profile.public_repos}</span></p>
                        <p className='profile-followers'>Followers<br/><span className='stats'>{profile.followers}</span></p>
                        <p className='profile-following'>Following<br/><span className='stats'>{profile.following}</span></p> 
                        </div>


                    </div>
                </div>
            </div>
            </>)}
        </div>
      
    </div>
  )
}

export default githSearch
