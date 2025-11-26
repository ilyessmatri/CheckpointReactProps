import players from "../players";
import Player from "./player";
const PlayerList = () => {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "space-around",
        marginTop: "10rem",
      }}
    >
      {players.map((el, i, t) => (
        <Player el={el} />
      ))}
    </div>
  );
};

export default PlayerList;
