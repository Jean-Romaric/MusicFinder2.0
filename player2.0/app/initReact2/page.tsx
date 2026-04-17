"use client"
import Image from "next/image";
import { config } from '@fortawesome/fontawesome-svg-core';
import '@fortawesome/fontawesome-svg-core/styles.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPlay } from '@fortawesome/free-solid-svg-icons';
import { faPause } from '@fortawesome/free-solid-svg-icons';
import { faForward } from '@fortawesome/free-solid-svg-icons';
import { faBackward } from '@fortawesome/free-solid-svg-icons';
import { faMicrophone } from '@fortawesome/free-solid-svg-icons';
import songs from "@/public/songs.json";
import React, { useEffect, useRef, useState } from 'react';

config.autoAddCss = false

export default function Home() {
  /*  useEffect(() => {
    // 1. Logique de l'effet (ex: appel API, souscription)
    console.log("Effet exécuté");
    console.log(songs);
    return () => {
      // 2. Fonction de nettoyage (cleanup) - Optionnelle
      // S'exécute avant le prochain effet ou au démontage du composant
      console.log("Nettoyage de l'effet");
    };
  }, [/* 3. Tableau de dépendances *///]); // [ 3. Tableau de dépendances */]


  const [isPlay, setIsPlay] = useState(false);
  let audioRef = useRef<HTMLAudioElement>(null);
  const [index, setIndex] = useState(0);// au depart playToggle prend index ici


  function changeSong(step: number, e: React.MouseEvent<HTMLButtonElement>) {
    const newIndex = (index + step + songs.length) % songs.length; 

    setIndex(newIndex); //remplacer la valeur de index par newIndex
    console.log("newIndex", newIndex);
    console.log("Ds function index:", index);// index se met ajout tardivement 

    togglePlay(newIndex);//valeur de newIndex

    /*setIndex((index + step + songs.length) % songs.length);
    console.log("Dans changeSong ancienne index(Je demande a chgé)", index); // pourquoi dans la fonction index ne chage pas au*/
  }

  console.log("hors de functions index", index);


  function togglePlay(music: number) { //onClick={() => togglePlay(index)}

    const audio = audioRef.current;

    if (!audio) return;

    if (!isPlay) {
      audio.src = songs[music].link;
      audio.play();
      setIsPlay(true);
    } else {
      audio.pause();
      setIsPlay(false);
    }
  }




  return (

    <div className="h-dvh md:h-screen  bg-[url('/background2.jpg')] bg-center bg-cover ">
      <div className="boxMusik flex w-80 mt-13 md:mt-30 mx-auto relative md:w-100 ">
        <audio src="null" className="song" ref={audioRef} />
        <div className={`musikPlayer w-280 h-150 px-3
          rounded-lg backdrop-blur-xl shadow-[0_8px_32px_0_rgba(31,38,135,0.37)]
            pt-4 `}>
          <div className="imgSong flex items-center justify-center rounded-full w-48 h-48 mx-auto bg-[linear-gradient(120deg,_#11d2d9,_#0170fe,_#fff)] ">
            <img src="https://www.dropbox.com/s/xxmwcz14hkn7iwl/happier.png?raw=1" alt=""
              className={` rounded-full w-45 h-45 ${isPlay ? "animate-spin [animation-duration:7000ms]" : ""}`} />{/*Animation de rotation "animate-spin [animation-duration:7000ms]" */}
          </div>
          <h1 className="musikTitle pt-2 text-center text-2xl">Title</h1>
          <p className="musikArtist text-center">Artist</p>

          <div className="evolutionMusik ">
            <div className="timeMusik flex mb-2">
              <span className="startMusik" >00:00</span>
              <span className="endMusik ml-auto">00:00</span>
            </div>

            <input type="range" id="progressMusik" name="null" min="0" max="100" step="1" value="90"
              className="block w-full h-2 bg-gray-200 rounded-lg
              cursor-pointer accent-blue-500                                                                                                                                        
              " />
          </div>
          <div className="buttonsMusik flex justify-evenly mt-5 ">
            <button className="backMusik text-2xl rounded-full w-15 cursor-pointer bg-blue-500" onClick={(e) => changeSong(-1, e)}><FontAwesomeIcon icon={faBackward} /></button>
            <button className="PlayPauseMusik text-2xl rounded-full  w-15 cursor-pointer bg-blue-500" onClick={() => togglePlay(index)}  ><FontAwesomeIcon icon={isPlay ? faPause : faPlay} /></button>{/*je compte a chaque click remplacer "faPlay" par "faPause"*/}
            <button className="nextMusik text-2xl rounded-full w-15 cursor-pointer bg-blue-500" onClick={(e) => changeSong(+1, e)} ><FontAwesomeIcon icon={faForward} /></button>
          </div>
          <div className="musikWriter h-1/3 mt-4 hide-scroll rounded-md  outline-2 outline-offset-2 outline-blue-500  ">
            <p className="p-2">Lorem ipsum dolor sit amet consectetur adipisicing</p>
            <p className="p-2">Lorem ipsum dolor sit amet consectetur adipisicing</p>
            <p className="p-2">Lorem ipsum dolor sit amet consectetur adipisicing</p>
            <p className="p-2">Lorem ipsum dolor sit amet consectetur adipisicing</p>
            <p className="p-2">Lorem ipsum dolor sit amet consectetur adipisicing</p>
            <p className="p-2">Lorem ipsum dolor sit amet consectetur adipisicing</p>
            <p className="p-2">Lorem ipsum dolor sit amet consectetur adipisicing</p>
            <p className="p-2">Lorem ipsum dolor sit amet consectetur adipisicing</p>
            <p className="p-2">Lorem ipsum dolor sit amet consectetur adipisicing</p>
            <p className="p-2">Lorem ipsum dolor sit amet consectetur adipisicing</p>
            <p className="p-2">Lorem ipsum dolor sit amet consectetur adipisicing</p>
            <p className="p-2">Lorem ipsum dolor sit amet consectetur adipisicing</p>
            <p className="p-2">Lorem ipsum dolor sit amet consectetur adipisicing</p>
            <p className="p-2">Lorem ipsum dolor sit amet consectetur adipisicing</p>
            <p className="p-2">Lorem ipsum dolor sit amet consectetur adipisicing</p>
            <p className="p-2">Lorem ipsum dolor sit amet consectetur adipisicing</p>
            <p className="p-2">Lorem ipsum dolor sit amet consectetur adipisicing</p>
          </div>
        </div>

        <div className="searchMusik flex justify-center items-center w-15 h-15 bg-[linear-gradient(120deg,_#11d2d9,_#0170fe,_#fff)]  text-3xl rounded-full absolute cursor-pointer animate-pulse ">{/*Anination de recherche "animate-pulse" */}
          <FontAwesomeIcon icon={faMicrophone} />
        </div>
        <div className="messageSearchingMusik flex justify-center items-center 
        h-6 text-lg  absolute cursor-pointer left-25  
        p-5 bg-[linear-gradient(120deg,_#11d2d9,_#0170fe,_#fff)] hidden">
          <p className="">Recheche en cours...</p>
        </div>
        <div className="messageError flex justify-center items-center 
        h-6 text-lg  absolute cursor-pointer left-25  
        p-5 bg-rose-500 hidden">
          <p className="">Erreur</p>
        </div>

        {/*Writer Musik*/}
      </div>

    </div>

  )
}
