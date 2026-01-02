import React from "react";
import Profile from "./components/Profile";
import Timer from "./components/Timer";
import './App.css';



class App extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      person: {
        fullName: "Anthony Hopkins",
        bio: `Anthony Hopkins, né le 31 décembre 1937 au Pays de Galles, est une légende du cinéma britannique et américain.\n
Il est célèbre pour ses rôles complexes, notamment Hannibal Lecter, et pour sa polyvalence.\n
Sa carrière est prolifique au théâtre, au cinéma et à la télévision, et il a remporté de nombreux prix, dont deux Oscars.\n
Il a également été anobli par la reine en 1993.`,
        imgSrc: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRQe-RnkbEV2rcFNXp2rnuGzF5q1h_iioUeow&s",
        profession: "acteur, réalisateur, producteur, scénariste et compositeur britannico-américain.",
      },
      shows: false,
      timeElapsed: 0,
    };
  }

  toggleProfile = () => {
   this.setState(prev => ({
    shows: !prev.shows,
    timeElapsed: prev.shows ? 0 : prev.timeElapsed
  }));
  };

  componentDidMount() {
    this.timer = setInterval(() => {
      this.setState((prevState) => ({
        timeElapsed: prevState.timeElapsed + 1,
      }));
    }, 1000);
  }

  componentWillUnmount() {
    clearInterval(this.timer);
  }

  render() {
   return (
    <div className="app-container">
      <div className="app-wrapper">
        <h1 className="app-title">Composant Basé sur une Classe</h1>

        <button className="btn" onClick={this.toggleProfile}>
          {this.state.shows ? "Masquer le profil" : "Afficher le profil"}
        </button>

        {this.state.shows && (
          <>
            <div className="time-card">
              <p className="time-label">Temps écoulé depuis le montage</p>
              <Timer time={this.state.timeElapsed} />
            </div>

            <Profile person={this.state.person} />
          </>
        )}
      </div>
    </div>
  );
  }
}

export default App;
