import React, { useState } from "react";
import friends from "../assets/datas/friends";

const FriendList = () => {
    const [friendList, setFriendList] = useState(friends);

    const isFollow = (friend) => {
        return friend.isFollowing === true;
    };

    const handleToggleFollow = (friendId) => {
        const updatedList = friendList.map((friend) => {
            if (friend.id === friendId) {
                return {
                    ...friend,
                    isFollowing: !friend.isFollowing,
                };
            }
            return friend;
        });

        setFriendList(updatedList);
    };

    return (
        <section className="profile-friends-card">
            <h3>My Friends</h3>
            <div>Total Friends: {friendList.length}</div>

            <div>
                {friendList?.map((friend) => {
                    const following = isFollow(friend);
                    return (
                        <div key={friend.id} className="friend-item">
                            <span style={{ fontWeight: "bold" }}>
                                {friend.name} - {friend.age} - {friend.address}
                            </span>
                            <button
                                onClick={() => handleToggleFollow(friend.id)}
                                className={`friend-btn ${following ? "following" : ""}`}
                            >
                                {following ? "Unfollow" : "Follow"}
                            </button>
                        </div>
                    );
                })}
            </div>
        </section>
    );
};

export default FriendList;