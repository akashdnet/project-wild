
import EventsClient from "./Client";


export default async function page() {
  return (
    <div className="flex flex-col gap-9 w-full">
      <h1 className="mt-2 text-5xl text-center font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600 drop-shadow-lg">Guestlist Manager</h1>     
      <EventsClient />
    </div>
  );
}
