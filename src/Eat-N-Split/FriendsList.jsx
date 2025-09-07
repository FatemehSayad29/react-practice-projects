/* eslint-disable react/prop-types */
import Friend from "./Friend";

export default function FriendList({ newfriends,onSelection ,selectedFriend }) {
  return (
    <div className="py-8">
      <ul className="gap-8 flex flex-col w-lg">
        {newfriends.map((friend) => (
          <Friend key={friend.id} friend={friend}  onSelection={onSelection} selectedFriend={selectedFriend}/>
        ))}
      </ul>
    </div>
  );
}
