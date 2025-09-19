import React from "react";

const user = {
    name: "Charlotte Nkuna",
    imageUrl: "https://e1.pxfuel.com/desktop-wallpaper/829/516/desktop-wallpaper-black-powerpuff-girl-powerpuff-girls-baddie-thumbnail.jpg",
    imageSize: 200,
  };

export default function Profile() {
    return(
        <div>
            <h1>{user.name}</h1>
            <img className="avatar" src={user.imageUrl} alt={"Photo of Charlotte Nkuna" + user.name}
                 style={{
                         width: user.imageSize,
                         height: user.imageSize,
                         borderRadius: '50%'
                        }}
            />
        </div>
    )
}