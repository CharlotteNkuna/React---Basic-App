import React from "react";

const user = {
    name: "Charlotte Nkuna",
    imageUrl: "https://i.pinimg.com/736x/b6/6d/c1/b66dc198ed3f91359ba50814ddd163b3.jpg",
    imageSize: 200,
  };

export default function Profile() {
    return(
        <div>
            <h1>{user.name}</h1>
            <img className="avatar" src={user.imageUrl} alt={"Photo of Charlotte Nkuna" + user.name}
                 style={{
                         width: user.imageSize,
                         height: user.imageSize
                        }}
            />
        </div>
    )
}