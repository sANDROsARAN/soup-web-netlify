songs = ["song 1", "song 2", "song 3", "song 4"];

export default function Page() {
    return (
  <div>
      <div className="grid grid-cols-6 grid-rows-6 w-full h-full p-10">
        {songs.map((s) => {
          const isExpanded = expanded === s.name;

          const handleClick = () => {
            // expand/collapse
            setExpanded(isExpanded ? null : s.name);
            // play song
            handlePlay(s.url, s.name);
          };

          return (
            <div
              key={s.name}
              onClick={handleClick}
              className={`hover:bg-[#FFFF00] transition-all duration-300 ${isExpanded ? "col-span-2 row-span-1" : "col-span-1 row-span-1"
                }`}
            >
              <SongItem
                name={s.name}
                url={s.url}
                isPlaying={currentSongName === s.name}
                analyser={analyser}
              />
            </div>
          );
        })}
      </div>
    </div>
  );
}

function RuntimeContextCard() {
    const title = `Netlify Context: running in ${ctx} mode.`;
    if (ctx === 'dev') {
        return (
            <Card title={title}>
                <p>Next.js will rebuild any page you navigate to, including static pages.</p>
            </Card>
        );
    } else {
        const now = new Date().toISOString();
        return (
            <Card title={title}>
                <p>This page was statically-generated at build time ({now}).</p>
            </Card>
        );
    }
}
