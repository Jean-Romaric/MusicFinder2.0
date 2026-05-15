"use client"
import Image from "next/image";
import { config } from '@fortawesome/fontawesome-svg-core';
import '@fortawesome/fontawesome-svg-core/styles.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faL, faPlay } from '@fortawesome/free-solid-svg-icons';
import { faPause } from '@fortawesome/free-solid-svg-icons';
import { faForward } from '@fortawesome/free-solid-svg-icons';
import { faBackward } from '@fortawesome/free-solid-svg-icons';
import { faMicrophone } from '@fortawesome/free-solid-svg-icons';
import { faCircleExclamation } from '@fortawesome/free-solid-svg-icons';
import { faAlignLeft } from '@fortawesome/free-solid-svg-icons';
import { faXmark } from '@fortawesome/free-solid-svg-icons';


//import { songs } from "@/data/songs";
import React, { use, useEffect, useRef, useState } from 'react';
import { a, label, tr } from "framer-motion/client";
import { title } from "process";
import { Music } from "lucide-react";
config.autoAddCss = false
import VoiceAnimation from "@/components/VoiceAnimation";



export default function Home() {

  type CSSVars = React.CSSProperties & {
    '--i': string;
  };

  //[react lie le code du haut vers le bas]
  let audioRef = useRef<HTMLAudioElement>(null); //l’élément <audio> n’existe pas encore au moment où React exécute le code
  let imgRef = useRef<HTMLImageElement | null>(null)   //React crée le DOM
  //<audio ref={audioRef} />, “ok, je vais attacher cet élément à audioRef”
  //audioRef equivaut mtn a l'element audio
  //let titleRef = useRef<HTMLHeadingElement>(null);
  //let artistRef = useRef<HTMLParagraphElement>(null);//valeur de depart dois etre null pour les elements
  let inputRef = useRef<HTMLInputElement>(null);

  const [isPlay, setIsPlay] = useState(false);
  const [index, setIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  const [totalTimeM, setTotalTimeM] = useState("00:00");
  const [currentTimeM, setCurrentTimeM] = useState("00:00");

  const [mediaRecorder, setMediaRecorder] = useState<MediaRecorder | null>(null);//mm pas utilisé mediaRecorder.
  const [open, setOpen] = useState(false);
  const [previewSonNotFound, setPreviewSonNotFound] = useState(false);



  // En relation avec Les API
  const [songRecon, setSongRecon] = useState<{
    title: string;
    artist: string;
    album: string;
    label: string;
    sorti: string;
    link: string;
  } | null>(null);//ici
  const [isError, setIsError] = useState<boolean>(false); //ici
  const [searchingSong, setSearchingSong] = useState<boolean>(false);
  const [songNotFound, setsongNotFound] = useState<boolean>(false);
  const [musikFound, setmusikFound] = useState<boolean>(false);
  const [lyrics, setLyrics] = useState<string | null>(null);
  const defaultImage = "/images/onde1.png";
  const defaultMusique = "/music/voice_preview_girl.mp3"
  const [songFromDeezer, setSongFromDeezer] = useState<{
    image: string;
    preview: string;
  } | null>(null)

  type Music = {
    title: string;
    artist: string;
    preview: string;
    lyrics: string;
    image: string;
    sorti: string;
  }
  const [musicList, setMusicList] = useState<Music[]>([]);//Music[] tb d'objet music
  const [isPlaying, setIsPlaying] = useState(false);
  const [showAlert, setShowAlert] = useState(true);

  function playAudio() {
    if (!audioRef.current) return;
    audioRef.current.play();
  }


  //joueur de song //togglePlay(music: number){}
  function togglePlay() {
    const audio = audioRef.current;

    if (!audio) {
      console.log('element audio existe pas')
      return
    };

    console.log('Bonjour')

    // if (audio.src == "http://localhost:3000/null") { // changer ici pour production et local
    //   audio.src = songs[music].link;
    // }

    //if (index !== music) {//  {/*Voici  } // Permer de passé d'une music a autre
    //   audio.src = songs[music].link;
    // }

    if (audio.paused) { //paused = true (avant play), il indique l'etat actuel de la musique.
      //reprend là où ça s'est arrêté
      audio.play().catch(err => console.log(err));
      setIsPlay(true);
    } else {
      audio.pause();
      setIsPlay(false);
    }
  }

  console.log("Rendu");
  //changeur de song
  function changeSong(step: number, e: React.MouseEvent<HTMLButtonElement>) {
    const newIndex = (index + step + musicList.length) % musicList.length;
    setIndex(newIndex); //remplacer la valeur de index par newIndex
    //togglePlay(newIndex);//valeur de newIndex
    //console.log("ds la function:", newIndex);
    const audio = audioRef.current;


    if (!audio) return;
    audio.src = musicList[newIndex].preview;
    /* title.textContent = songs[newIndex].name; // textContent pour ecrire dans le contenu
     artist.textContent = songs[newIndex].artists;*/
    audio.play().catch(err => console.log(err));
    setIsPlay(true)
  }

  // Effet pr jouer la musique suivante automatiquement à la fin de la musique actuelle
  useEffect(() => {

    const audio = audioRef.current;
    const img = imgRef.current;

    if (!audio) {
      console.log("Element audio n'existe pas");
      return
    };
    if (!img) {
      console.log("Element audio n'existe pas");
      return
    };
    const handleEnded = () => { //Fin de musique "usic = newIndex"

      //img.src = songFromDeezer?.image;

      const newIndex = (index + 1) % musicList.length;
      setIndex(newIndex);
      //console.log('Valeur de newIndex:', newIndex)
      //console.log('index dans le useEffect:', index);

      //togglePlay(newIndex);
      togglePlay();

    };           ///La musique se termine handleEnded s'exécute.

    audio.addEventListener('ended', handleEnded);

    return () => {
      audio.removeEventListener('ended', handleEnded);
      console.log("Nettoyage de l'useEffect_01");
    };
  }, [index]);

  //Slide de progression de la musique
  useEffect(() => {// console.log("Effet exécuté au montage uniquement");
    const audio = audioRef.current;
    if (!audio) return;

    const updateProgress = () => {
      const percent = (audio.currentTime / audio.duration) * 100;
      setProgress(percent || 0);
      //console.log("appel de function updateProgress a chaque instant lorsque la music evolue (timeupdate)");
    };

    audio.addEventListener("timeupdate", updateProgress);

    return () => {
      audio.removeEventListener("timeupdate", updateProgress);
    };
  }, []);//On ajoute l’écouteur une seule fois 

  //Modificateur de position du slider
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const audio = audioRef.current;
    if (!audio) return;

    const value = Number(e.target.value);
    audio.currentTime = (value / 100) * audio.duration;//transformer une position en % (0 → 100) en secondes réelles dans la musique
    setProgress(value); //mettre à jour l’état React progress avec la nouvelle valeur
  };

  //compteurs de temps musik
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    //console.log(audio.duration)
    const handleTimeEnd = () => {

      const formatTime = (time: number) => {
        const min = Math.floor(time / 60);
        const sec = Math.floor(time % 60);
        const formattedMin = min < 10 ? `0${min}` : `${min}`;
        const formattedSec = sec < 10 ? `0${sec}` : `${sec}`;

        return `${formattedMin}:${formattedSec}`;
      };
      setTotalTimeM(formatTime(audio.duration))

    }
    audio.addEventListener("loadedmetadata", handleTimeEnd);


    const handleChange = () => {
      const formatTime = (time: number) => {
        let min = Math.floor(time / 60);
        let sec = Math.floor(time % 60);
        const formattedMin = min < 10 ? `0${min}` : `${min}`;
        const formattedSec = sec < 10 ? `0${sec}` : `${sec}`;

        return `${formattedMin}:${formattedSec}`;
      };
      setCurrentTimeM(formatTime(audio.currentTime))
    }
    audio.addEventListener("timeupdate", handleChange);



    return () => {
      audio.removeEventListener("loadedmetadata", handleTimeEnd);
      audio.removeEventListener("timeupdate", handleChange)
    }
  }, [index]); // S'exécute uniquement si 'total' change

  //Recherche de musique par ecoute musicale
  const searchSong = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: {
          echoCancellation: true,
          noiseSuppression: true,
          autoGainControl: true,
          channelCount: 1,
          sampleRate: 44100
        }
      });
      audio.pause();
      setIsPlay(false);
      setSearchingSong(true);
      setIsError(false);
      setmusikFound(false);


      const recorder = new MediaRecorder(stream, { audioBitsPerSecond: 128000 }); //crée un enregistreur audio à partir du micro
      let chunks: Blob[] = [];                    //,{audioBitsPerSecond: 128000}

      recorder.ondataavailable = (e) => {
        if (e.data.size > 0) { //if (e.data.size > 1000)
          chunks.push(e.data);
        }
      };

      recorder.onstop = async () => {
        // utiliser le mimeType natif du recorder 
        const audioBlob = new Blob(chunks, { type: recorder.mimeType });

        if (audioBlob.size > 0) {
          await sendAudio(audioBlob);
        } else {
          console.error("L'enregistrement est vide");
        }

        stream.getTracks().forEach(track => track.stop());
      };

      recorder.start();

      setTimeout(() => {
        if (recorder.state !== "inactive") {
          recorder.stop();
          //setSearchingSong(false);
        }
      }, 12000);//ligne s'exécutera après 10 secondes

      setMediaRecorder(recorder);

    } catch (err) {
      console.error(err);
      alert("Erreur micro : " + err); // debug pr mobile
      setSearchingSong(false);
    }
  };

  const sendAudio = async (audioBlob: Blob) => {

    const formData = new FormData();
    formData.append("file", audioBlob);

    // token
    formData.append("api_token", "343cd13d1b77bd3b94784475204e407e");

    try {
      const res = await fetch("https://api.audd.io/", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();
      //console.log("Réponse :", data);
      console.log("data.result :", data.result);

      if (data.result) {
        console.log("Titre :", data.result.title);
        console.log("Artiste :", data.result.artist);
        const song = {
          title: data.result.title,
          artist: data.result.artist, // son contient nom de la m et l'artists
          album: data.result.album,
          label: data.result.label,
          sorti: data.result.release_date,
          link: data.song_link
        };
        //alert(`Titre du son :${song.title}`);
        setSearchingSong(false);
        setSongRecon(song);
        setmusikFound(true);
        navigator.vibrate?.(300);
        findLyricsSong(song.title, song.artist);
        getSongDeezer(song.title, song.artist);



      } else {
        console.log(" Musique pas reconnue");
        console.log(data.result)
        setSearchingSong(false);
        navigator.vibrate?.(300);
        setsongNotFound(true);
        setmusikFound(false);
        setTimeout(() => {
          setsongNotFound(false);
        }, 4000); //attends  4sec et tu caches
      }

    } catch (err) {
      console.error(err);
      setIsError(true);
      navigator.vibrate?.([200, 50, 200]);
      setTimeout(() => {
        setIsError(false);
      }, 2000);
      setSearchingSong(false);//Quand ya erreur de connection ect...
      console.log("Erreur API recheche son");
    }
  };

  //Api lyrics
  const findLyricsSong = async (title: string, artist: string) => {
    try {

      const res = await fetch(
        `https://lrclib.net/api/get?track_name=${title}&artist_name=${artist}`
      );

      const data = await res.json();
      console.log(data.syncedLyrics);
      setLyrics(data.plainLyrics);


    } catch (err) {
      console.error("Erreur :", err);
      setIsError(true);
       setTimeout(() => {
        setIsError(false);
      }, 2000);
      console.log("erreur: API lyrics");
    }

  }
  //api Deezer
  const getSongDeezer = async (title: string, artist: string) => {
    try {

      const query = `artist:"${artist}" track:"${title}"`;
      const img = imgRef.current;

      const res = await fetch(
        `https://corsproxy.io/?https://api.deezer.com/search?q=${encodeURIComponent(query)}`
      );

      const data = await res.json();
      const song = data.data[0];
      console.log("Donnée obtenu:", data);
      console.log({
        /*title: song.title,
        artist: song.artist.name,*/
        cover: song.album.cover_big,
        preview: song.preview,
      });

      if (!img) {
        console.log("img n'existe pas")
        return;
      }

     /* if (data.data[0] == 0) {// quand ya rien dans le tb 
        const audio = audioRef.current;
        if (!audio) {
          console.log('element audio existe pas')
          return
        };
        audio.pause();
        setPreviewSonNotFound(true);

      }*/

      alert(data.data[0]);


      setSongFromDeezer({
        image: song.album.cover_big,
        preview: song.preview,
      })

      //construction d'objet music
      /* const newMusic: Music = { //cette ver newMusic dois respecter la structure de music
         title: song.title,
         artist: song.artist.name,
         preview: song.preview,
         lyrics: lyrics || "desolé pas disponible",
         image: song.album.cover_big,
         sorti: songRecon?.sorti || "pas disponible",
       }
       setMusicList([newMusic]);
        console.log('Tableau de musique ', musicList);
       console.log('titre musique:', musicList[index]?.preview);   
       */
    } catch (err) {
      console.error(err);
      //alert(err);
      navigator.vibrate?.([200, 50, 200]);
      console.log("erreur: API Deezer")
      setIsError(true);
      setTimeout(() => {
        setIsError(false);
      }, 2000);
    }
  };

  //Message de defaillance
 
  useEffect(() => {
  alert(
    "Certaines musiques peuvent ne pas être lues  à cause des limitations des services utilisés, mais les informations de la chanson resteront disponibles. Merci."
  );
}, []);

  return (

    <div className="h-dvh md:h-screen  bg-[url('/images/background2.jpg')] bg-center bg-cover no-scrollbar overflow-y-scroll " style={{ color: "#ededed" }}>
      <div className="boxMusik flex w-80 mt-13 md:mt-30 mx-auto relative md:w-100">
        {/*<audio src={songFromDeezer?.preview || defaultMusique} className="song" ref={audioRef} /> */}{/*src="null"*/}
        <div className={`musikPlayer w-280  px-3 {//ici}
          rounded-lg backdrop-blur-xl shadow-[0_8px_32px_0_rgba(31,38,135,0.37)]
            pt-4 `}>
          <div className="imgSong flex items-center justify-center rounded-full w-48 h-48 mx-auto bg-[linear-gradient(120deg,_#11d2d9,_#0170fe,_#fff)] ">
            <img src={songFromDeezer?.image || defaultImage}
              alt="son"
              className={` rounded-full w-45 h-45  ${isPlay ? "animate-spin [animation-duration:7000ms]" : ""}`}
              ref={imgRef}
            />      {/*Animation de rotation "animate-spin [animation-duration:7000ms]" */}
          </div>
          {songRecon && (
            <>
              <h1 className="musikTitle pt-2 text-center text-2xl" >
                {songRecon?.title}
              </h1>
            </>
          )}


          {songRecon && (
            <>
              <p className="musikTitle pt-2 text-center text-2xl" >
                {songRecon?.artist}
              </p>
            </>
          )}



          <div className="evolutionMusik ">
            <div className="timeMusik flex mb-2">
              <span className="startMusik" >{currentTimeM}</span>
              <span className="endMusik ml-auto">{totalTimeM}</span>
            </div>

            <input type="range" id="progressMusik" name="null"
              min="0"
              max="100"
              step="1"
              value={progress}//
              onChange={handleChange}
              className="block w-full h-2 bg-gray-200 rounded-lg
             cursor-pointer accent-blue-500                                                                                                                                        
             "ref={inputRef} />
          </div>
          <div className="buttonsMusik flex justify-evenly mt-5 ">
            <button className={`backMusik text-2xl rounded-full w-15 cursor-pointer bg-blue-500 hidden`} onClick={(e) => changeSong(-1, e)} disabled={searchingSong}><FontAwesomeIcon icon={faBackward} style={{ color: "#ededed" }} /></button>
            <button className="PlayPauseMusik text-2xl rounded-full  w-15 cursor-pointer bg-blue-500" onClick={() => togglePlay()} disabled={searchingSong}  ><FontAwesomeIcon icon={isPlay ? faPause : faPlay} style={{ color: "#ededed" }} /></button>{/*{() => togglePlay(index)}*/}
            <button className="nextMusik text-2xl rounded-full w-15 cursor-pointer bg-blue-500 hidden" onClick={(e) => changeSong(+1, e)} disabled={searchingSong} ><FontAwesomeIcon icon={faForward} /></button>
          </div>
          <div className={`
            musikWriter h-1/3 mt-4
             hide-scroll rounded-md
            outline-2 outline-offset-2
             outline-blue-500 
             ${musikFound ? "" : "hidden"}`
          }>{/*ici*/}
            <div className="
            text-center mt-3 mb-8 font-bold text-center text-3xl">INFORMATIONS</div>

            <div className="px-5 md:px-6 space-y-3">

              {/* Morceau */}
              <div className="grid grid-cols-[90px_1fr] items-center gap-2 ">

                <span className="font-bold">
                  Morceau:
                </span>

                {songRecon && (
                  <>
                    <span className="truncate">
                      {songRecon?.title}
                    </span>
                  </>
                )}

              </div>

              <hr className="md:w-80" />

              {/* Artiste */}
              <div className="grid grid-cols-[90px_1fr] items-center gap-2">

                <span className="font-bold">
                  Artiste:
                </span>

                {songRecon && (
                  <>
                    <span className="truncate">
                      {songRecon?.artist}
                    </span>
                  </>
                )}

              </div>
              <hr className="md:w-80" />
              {/* Sortie */}
              <div className="grid grid-cols-[90px_1fr] items-center gap-2">
                <span className="font-bold">
                  Album:
                </span>
                {songRecon && (
                  <>
                    <span className="truncate">
                      {songRecon?.album}
                    </span>
                  </>
                )}
              </div>

              <hr className="md:w-80" />

              {/* Sortie */}
              <div className="grid grid-cols-[90px_1fr] items-center gap-2">

                <span className="font-bold">
                  Sorti:
                </span>
                {songRecon && (
                  <>
                    <span className="truncate">
                      {songRecon?.sorti}
                    </span>
                  </>
                )}

              </div>

              <hr className="md:w-80" />

              {/* Lien */}
              <div className="grid grid-cols-[90px_1fr] items-center gap-2">

                <span className="font-bold">
                  Lien:
                </span>

                <a href={`https://www.youtube.com/results?search_query=${encodeURIComponent(
                  `${songRecon?.title} ${songRecon?.artist}`
                )}`} className=" text-blue-400 cursor-pointer">
                  Voir sur YouTube
                </a>

              </div>

              <hr className="md:w-80" />

            </div>

          </div>
          <p className="invisible">.</p>
        </div>

        <button
          className={`
        searchMusik flex 
        justify-center 
        items-center 
        w-7 h-11
        md:w-10 md:h-12 
        bg-[linear-gradient(120deg,_#11d2d9,_#0170fe,_#fff)]
          text-2xl rounded-full absolute
           cursor-pointer animate-pulse
           left-2 top-2 
           ${searchingSong ? "hidden" : ""}
           
        `}
          onClick={searchSong}>
          {/*ref = {micPhoneRef } */}
          {/*a ajouter disabled={true} q button  quand rcherche en cours*/}
          <FontAwesomeIcon icon={faMicrophone} />{/*Anination de recherche "animate-pulse" */}
        </button>

        <button
          className={`
        searchMusik flex 
        justify-center 
        items-center 
        w-7 h-11 
        md:w-10 md:h-12 
        bg-[linear-gradient(120deg,_#11d2d9,_#0170fe,_#fff)]
          text-2xl rounded-full absolute
           cursor-pointer 
           left-70 top-2 
           md:left-88
           ${musikFound ? "" : "hidden"} 
        `}
          onClick={() => setOpen(!open)}//vrai
        >
          {/*a ajouter disabled={true} q button  quand rcherche en cours*/}
          <FontAwesomeIcon icon={faAlignLeft} />
        </button>

        {/*conteneur de lyrics*/}
        <div className={`
        absolute
        rounded-2xl
          text-white
          transition-all 
          duration-500 
          ease-in-out
          backdrop-blur-3xl
          w-81
          md:w-100
          ${open ? "opacity-100 scale-100" : "opacity-0 scale-95 pointer-events-none"}
        `}>
          <div className="closer  
          rounded
          outline-2 outline-offset-2 
          outline-blue-500 flex justify-end         
          bg-[linear-gradient(120deg,_#fff,_#0170fe,_#11d2d9)]
            ">
            <button
              className="text-white text-2xl hover:rotate-90 transition-all duration-300 cursor-pointer ">
              <FontAwesomeIcon icon={faXmark}
                onClick={() => setOpen(!open)}//faux
              />
            </button>
          </div>
          <div id="" className="hide-scroll h-122 " >
            <pre className="p-3 whitespace-pre-wrap">
              {lyrics || "Veillez attendre pour le Lyrics svp  !"}
            </pre>
          </div>
          <div className="controler backdrop-blur-3xl rounded-md  outline-2 outline-offset-2 outline-blue-500 h-30 pt-4 px-2 mb-5 ">
            <div className="evolutionMusik ">
              <div className="timeMusik flex mb-2">
                <span className="startMusik" >{currentTimeM}</span>
                <span className="endMusik ml-auto">{totalTimeM}</span>
              </div>

              <input type="range" id="progressMusik" name="null"
                min="0"
                max="100"
                step="1"
                value={progress}//
                onChange={handleChange}
                className="block w-full h-2 bg-gray-200 rounded-lg
             cursor-pointer accent-blue-500                                                                                                                                        
             "ref={inputRef} />
            </div>
            <div className="buttonsMusik flex justify-evenly mt-5">
              <button className={`backMusik text-2xl rounded-full w-15 cursor-pointer bg-blue-500 hidden`} onClick={(e) => changeSong(-1, e)} disabled={searchingSong}><FontAwesomeIcon icon={faBackward} /></button>
              <button className="PlayPauseMusik text-2xl rounded-full  w-15 cursor-pointer bg-blue-500" onClick={() => togglePlay()} disabled={searchingSong}  ><FontAwesomeIcon icon={isPlay ? faPause : faPlay} /></button>
              <button className="nextMusik text-2xl rounded-full w-15 cursor-pointer bg-blue-500 hidden" onClick={(e) => changeSong(+1, e)} disabled={searchingSong} ><FontAwesomeIcon icon={faForward} /></button>
            </div>
          </div>
        </div>

        {/*Animation de parole instruction*/}
        <div className={`
        flex justify-center items-center 
        absolute  left-15  top-3 md:top-3
        p-5  backdrop-blur-xl flex-col md:left-24
        rounded-full w-50 h-50 z-40 rounded-3xl
        shadow-[inset_0_4px_10px_rgba(0,0,0,0.6)] 
        md:w-51 md:h-51
        ${musikFound ? "hidden" : " "}
        ${searchingSong ? "hidden" : " "}
        `}>
          <p className={`font-[Audiowide]mb-6 text-2xl md:text-3xl font-bold`} >Bonjour</p>
          <audio
            ref={audioRef}
            src={songFromDeezer?.preview || defaultMusique}
            onPlay={() => setIsPlaying(true)}
            onPause={() => setIsPlaying(false)}
            onEnded={() => setIsPlaying(false)}
          />

          {/* Appel du composant */}
          <VoiceAnimation isPlaying={isPlaying} />

          {/*<button
                onClick={playAudio}
                className="mt-5 px-5 py-2 bg-cyan-500 rounded-xl"
              >
                Jouer la voix
              </button> */}

        </div>

        {/*Animation de recherche*/}
        <div className={`messageSearchingMusik flex justify-start 
        h-50 rounded-lg text-lg  absolute cursor-pointer left-14  top-5 md:top-4 
        p-5  backdrop-blur-xl flex-col md:left-24 ${searchingSong ? "" : " hidden"}`}>
          <p className={`font-[Roboto]`}>Recheche en cours...</p>
          <div className={`w-full flex flex-col items-center justify-center   ${searchingSong ? "" : "hidden"}  ${songNotFound ? "hidden" : " "}`}>{/**/}
            <div className=" flex flex-row gap-x-2 items-center justify-center ">
              <div className="wave rounded-full w-2 h-7 bg-blue-500" style={{ '--i': '.1s' } as CSSVars}></div>
              <div className="wave rounded-full w-2 h-15 bg-blue-500" style={{ '--i': '.2s' } as CSSVars}></div>
              <div className="wave rounded-full w-2 h-7 bg-blue-500" style={{ '--i': '.4s' } as CSSVars}></div>
              <div className="wave rounded-full w-2 h-11 bg-blue-500" style={{ '--i': '.7s' } as CSSVars}></div>
              <div className="wave rounded-full w-2 h-23 bg-blue-500" style={{ '--i': '.6s' } as CSSVars}></div>
              <div className="wave rounded-full w-2 h-35 bg-blue-500" style={{ '--i': '.5s' } as CSSVars}></div>
              <div className="wave rounded-full w-2 h-23 bg-blue-500" style={{ '--i': '.6s' } as CSSVars}></div>
              <div className="wave rounded-full w-2 h-11 bg-blue-500" style={{ '--i': '.7s' } as CSSVars}></div>
              <div className="wave rounded-full w-2 h-7 bg-blue-500" style={{ '--i': '.4s' } as CSSVars}></div>
              <div className="wave rounded-full w-2 h-15 bg-blue-500" style={{ '--i': '.2s' } as CSSVars}></div>
              <div className="wave rounded-full w-2 h-7 bg-blue-500" style={{ '--i': '.1s' } as CSSVars}></div>
            </div>
          </div>
        </div>

        {/*----erreur song pas trouvé -------------- */}
        <div className={`messageSearchingMusik flex justify-start 
        h-50 rounded-lg text-lg  absolute cursor-pointer left-14 
        p-5  backdrop-blur-xl flex-col md:left-24 top-18 md:top-18  ${songNotFound ? "" : " hidden"}`}>

          <p className={` font-[Roboto] `}>{/*false premiier clic*/}
            Musique pas reconnue
          </p>
          <div className={`nusicNotFound flex justify-center mt-4 font-[Roboto] `}>{/*not found [hidden]*/}
            <FontAwesomeIcon icon={faCircleExclamation} size="5x" />
          </div>
        </div>

        {/*erreurs connexion.... */}
        <div className={`messageError flex justify-center items-center 
        h-6 text-lg  absolute cursor-pointer left-30  md:left-40  
        p-5 bg-rose-500 rounded-lg  ${isError ? "shake" : "hidden"}`}>
          <p className="">Erreur</p>
        </div>
      
      </div>
    </div>

  )
}
