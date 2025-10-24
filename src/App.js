import { useState } from "react";

const initialFriends = [
  {
    id: 118836,
    name: "Clark",
    image: "https://i.pravatar.cc/48?u=118836",
    balance: -7,
  },
  {
    id: 933372,
    name: "Sarah",
    image: "https://i.pravatar.cc/48?u=933372",
    balance: 20,
  },
  {
    id: 499476,
    name: "Anthony",
    image: "https://i.pravatar.cc/48?u=499476",
    balance: 0,
  },
];

function AddFriendForm({
  friendsList,
  setFriendList,
  addButton,
  setAddButton,
}) {
  const [newFriend, setNewFriend] = useState("");
  const [photo, setPhoto] = useState("");
  return (
    <form className="form-add-friend">
      <label>Add Friend</label>
      <input
        type="text"
        value={newFriend}
        onChange={(e) => {
          setNewFriend(e.target.value);
        }}
      />
      <label>Picture</label>
      <input
        type="text"
        value={photo}
        onChange={(e) => {
          setPhoto(e.target.value);
        }}
      />
      <button
        className="button"
        onClick={() => {
          setFriendList([
            ...friendsList,
            {
              id: Math.trunc(Math.random() * 10000),
              name: newFriend,
              photo: photo,
            },
          ]);
          setAddButton(!addButton);
        }}
      >
        Add
      </button>
      <button
        className="button"
        onClick={() => {
          setAddButton(!addButton);
        }}
      >
        Close
      </button>
    </form>
  );
}

function SplitBillForm({
  currentClicked,
  setShowForm,
  setCurrentClicked,
  friendList,
  setFriendList,
}) {
  const [yourExpense, setYourExpense] = useState("");
  const [friendExpense, setFriendExpense] = useState("");
  const [totalExpense, setTotalExpense] = useState("");
  const [whoPaid, setWhoPaid] = useState("You");

  function handleSplit() {
    const updatedList = friendList.map((friend) => {
      if (currentClicked.id === friend.id) {
        if (whoPaid === "You") {
          return { ...friend, balance: friend.balance + friendExpense };
        } else {
          return {
            ...friend,
            balance: friend.balance - yourExpense,
          };
        }
      } else {
        return { ...friend };
      }
    });

    setFriendList(updatedList);
  }

  return (
    <>
      <h2>Split a bill with {currentClicked.name}</h2>;
      <form className="form-add-friend">
        <label>Total Expense</label>
        <input
          type="text"
          value={totalExpense}
          onChange={(e) => {
            const num = +e.target.value;
            setTotalExpense(+num);
          }}
        />
        <label>Your Expense</label>
        <input
          type="text"
          value={yourExpense}
          onChange={(e) => {
            const num = +e.target.value;
            setYourExpense(+num);
            setFriendExpense(totalExpense - num);
          }}
        />
        <label>Your Expense</label>
        <input type="text" disabled value={friendExpense} />

        <label>Who Paid</label>
        <select
          onChange={(e) => {
            setWhoPaid(e.target.value);
          }}
        >
          <option type="text">You</option>
          <option type="text">{currentClicked.name}</option>
        </select>

        <button
          className="button"
          onClick={(e) => {
            e.preventDefault();
            handleSplit();
            setShowForm(false);
            setCurrentClicked(null);
          }}
        >
          Split The Bill
        </button>
      </form>
    </>
  );
}

function AddFriendButton({
  addButton,
  setAddButton,
  friendsList,
  setFriendList,
}) {
  return (
    <>
      {!addButton ? (
        <button
          className="form-add-friend button"
          onClick={() => {
            console.log("clicked");
            setAddButton(!addButton);
          }}
        >
          Add Friend
        </button>
      ) : (
        <AddFriendForm
          friendsList={friendsList}
          setFriendList={setFriendList}
          addButton={addButton}
          setAddButton={setAddButton}
        />
      )}
    </>
  );
}

function FriendsList({
  friendsList,
  setCurrentClicked,
  setShowForm,
  showForm,
}) {
  const friends = friendsList;
  return (
    <ul>
      {friends.map((friend) => {
        return (
          <FriendData
            friend={friend}
            key={friend.id}
            setCurrentClicked={setCurrentClicked}
            setShowForm={setShowForm}
            showForm={showForm}
          />
        );
      })}
    </ul>
  );
}

function FriendData({ friend, setShowForm, showForm, setCurrentClicked }) {
  return (
    <li>
      <img src={friend.image} alt={friend.name} />
      <h3>{friend.name}</h3>
      <button
        className="button"
        onClick={() => {
          setShowForm(true);
          setCurrentClicked(friend);
        }}
      >
        Select
      </button>
      {friend.balance < 0 ? (
        <p className="red">
          You owe {friend.name} {-friend.balance} $
        </p>
      ) : friend.balance > 0 ? (
        <p className="green">
          {friend.name} owes you {friend.balance} $
        </p>
      ) : (
        <p>You and {friend.name} are even</p>
      )}
    </li>
  );
}

export default function App() {
  const [addButton, setAddButton] = useState(false);
  const [friendsList, setFriendList] = useState(initialFriends);
  const [currentClicked, setCurrentClicked] = useState(null);
  const [showForm, setShowForm] = useState(false);

  return (
    <div className="app">
      <div className="sidebar">
        <FriendsList
          friendsList={friendsList}
          setCurrentClicked={setCurrentClicked}
          setShowForm={setShowForm}
        />
        <AddFriendButton
          addButton={addButton}
          setAddButton={setAddButton}
          setFriendList={setFriendList}
          friendsList={friendsList}
        />
      </div>
      <div>
        {showForm && (
          <SplitBillForm
            currentClicked={currentClicked}
            setShowForm={setShowForm}
            friendList={friendsList}
            setCurrentClicked={setCurrentClicked}
            setFriendList={setFriendList}
          />
        )}
      </div>
    </div>
  );
}
