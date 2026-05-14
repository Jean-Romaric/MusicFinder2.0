'use client';
import { useState } from "react";

export default function Lyrics (){
 
    const [Lyrics, setLyrics] = useState<string|null>(null);
    const [isError, setIsError] = useState<boolean>(false);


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
      console.log("erreur: API lyrics");
    }

  }

    return(
        <>

        </>
    )
}