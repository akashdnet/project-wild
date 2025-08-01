"use client";

import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { fetchEvents } from "@/server/features";
import Skeleton from "@/app/(root)/dashboard/events/loading";
import DeleteConfirmModal from "@/components/ui/DeleteConfirmModal";
import EventManager from "@/components/features/events/EventManager";
import EventForm from "@/components/features/events/EventForm";
import Image from "next/image";
import { IEvent } from "@/server/features/events/event.interface";

export default function EventClient() {
  const { data, error, isLoading } = useQuery({
    queryKey: ["events"],
    queryFn: fetchEvents,
  });

  const [editingPost, setEditingPost] = useState<IEvent | null>(null);
  const [duplicatingPost, setDuplicatingPost] = useState<IEvent | null>(null);
  const [deletingPostId, setDeletingPostId] = useState<string | undefined>(
    undefined
  );
  const [searchTerm, setSearchTerm] = useState("");
  const [sortBy, setSortBy] = useState<"latest" | "upcoming">("latest");

  const now = new Date();

  const filteredPosts = data
    ?.filter((event: IEvent) =>
      event.name?.toLowerCase().includes(searchTerm.toLowerCase())
    )
    ?.filter((event: IEvent) => {
      if (sortBy === "upcoming") {
        return event.startDate && new Date(event.startDate) >= now;
      }
      return true; // latest হলে সবই দেখাবে
    });

  const sortedPosts = [...(filteredPosts || [])].sort((a, b) => {
    if (sortBy === "latest") {
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    } else {
      return new Date(a.startDate).getTime() - new Date(b.startDate).getTime();
    }
  });

  if (isLoading) return <Skeleton />;
  if (error)
    return (
      <p className="flex justify-center items-center min-h-screen text-red-500 text-center">
        Error fetching posts
      </p>
    );



    console.log(sortedPosts[0])


  return (
    <div className="flex flex-col h-screen">
      {/* Search Field */}
      <div className="px-6 mt-6">
        <EventManager onSearch={setSearchTerm} />
      </div>

      {/* Sort Buttons Above Table */}
      <div className="px-6 mt-4 flex gap-2">
        <span className="text-white font-semibold pt-2">Sort:</span>
        <button
          className={`px-4 py-2 rounded transition text-sm ${
            sortBy === "latest"
              ? "bg-blue-600 text-white"
              : "bg-gray-300 text-gray-800"
          } hover:bg-blue-700`}
          onClick={() => setSortBy("latest")}
        >
          Latest
        </button>
        <button
          className={`px-4 py-2 rounded transition text-sm ${
            sortBy === "upcoming"
              ? "bg-blue-600 text-white"
              : "bg-gray-300 text-gray-800"
          } hover:bg-blue-700`}
          onClick={() => setSortBy("upcoming")}
        >
          Upcoming
        </button>
      </div>

      {/* Event Table */}
      <div className="w-full p-6 bg-white/10 backdrop-blur-md rounded-xl shadow-lg border border-white/20 mt-4 overflow-auto">
        <table className="w-full border-collapse text-white">
          <thead>
            <tr className="border-b border-white/30">
              <th className="p-3 text-left">Image</th>
              <th className="p-3 text-left">Name</th>
              <th className="p-3 text-left">Details</th>
              <th className="p-3 text-left">Event Date</th>
              <th className="p-3 text-left">Actions</th>
            </tr>
          </thead>
          <tbody>
            {sortedPosts?.map((event: IEvent) => (
              <tr
                key={event.id}
                className="border-b border-white/20 hover:bg-white/20 transition"
              >
                <td className="p-2">
                  <Image
                    src={event.mainImage as string}
                    width={80}
                    height={80}
                    alt="image"
                    loading="lazy"
                    className="object-cover rounded"
                  />
                </td>
                <td className="p-2">{event.name}</td>
                <td className="p-2 max-w-xs truncate" title={event.details}>
                  {event.details}
                </td>

                <td className="p-2">
                  {event?.startDate ? (
                    <>
                      <div>
                        
                        {new Date(event.startDate).toLocaleDateString()},
                      </div>
                      <div>
                        {event?.startTime && convertToAMPM(event.startTime)}
                      </div>
                    </>
                  ) : (
                    "Unavailable"
                  )}
                </td>
                <td className="p-2 flex gap-2">
                  <button
                    onClick={() => setEditingPost(event)}
                    className="px-3 py-1 bg-blue-500 rounded text-white hover:bg-blue-600"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => setDuplicatingPost(event)}
                    className="px-3 py-1 bg-yellow-500 rounded text-white hover:bg-yellow-600"
                  >
                    Duplicate
                  </button>
                  <button
                    onClick={() => setDeletingPostId(event.id)}
                    className="px-3 py-1 bg-red-500 rounded text-white hover:bg-red-600"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Modals */}
      {editingPost && (
        <EventForm event={editingPost} onClose={() => setEditingPost(null)} />
      )}
      {duplicatingPost && (
        <EventForm
          event={{ ...duplicatingPost, id: "" }}
          onClose={() => setDuplicatingPost(null)}
          isDuplicate={true}
        />
      )}
      {deletingPostId && (
        <DeleteConfirmModal
          eventId={deletingPostId}
          onClose={() => setDeletingPostId(undefined)}
        />
      )}
    </div>
  );
}

function formatDateTime(value?: string | Date): { date: string; time: string } {
  if (!value) return { date: "Not available", time: "" };

  const dateObj = new Date(value);
  return {
    date: dateObj.toLocaleDateString(), // "6/21/2025"
    time: dateObj.toLocaleTimeString(), // "6:00:00 AM"
  };
}









function convertToAMPM(time:string) {
  // 24-hour format যাচাই (HH:MM ফরম্যাট)
  const regex = /^([01]?[0-9]|2[0-3]):([0-5][0-9])$/;

  // যদি সময় অবৈধ হয়, তাহলে null ফেরত দিন
  if (!regex.test(time)) {
    return null;
  }

  // সঠিক সময় হলে 24-hour format কে local AM/PM ফরম্যাটে রূপান্তর করুন
  const date = new Date(`1970-01-01T${time}:00`);

  return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: true });
}