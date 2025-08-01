"use client";

import { useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { fetchEvents, eventsActions } from "@/server/features";
import Skeleton from "@/components/Skeleton";
import DeleteConfirmModal from "@/components/ui/DeleteConfirmModal";
import EventManager from "./Manager";
import EventForm from "./Form";
import Image from "next/image";
import { motion } from "framer-motion";
import { IEvent } from "@/server/features/events/event.interface";
import { convertToAMPM } from "@/utils/formatters";

export default function EventClient() {
  const { data, error, isLoading } = useQuery({
    queryKey: ["events"],
    queryFn: fetchEvents,
  });
  const queryClient = useQueryClient();

  const [editingPost, setEditingPost] = useState<IEvent | null>(null);
  const [duplicatingPost, setDuplicatingPost] = useState<IEvent | null>(null);
  const [deletingPostId, setDeletingPostId] = useState<string>();
  const [searchTerm, setSearchTerm] = useState("");
  const [sortBy, setSortBy] = useState<"latest" | "upcoming">("latest");

  const now = new Date();

  const filteredPosts = data
    ?.filter((data: any) =>
      data.name?.toLowerCase().includes(searchTerm.toLowerCase())
    )
    ?.filter((data: any) => {
      if (sortBy === "upcoming") {
        return data.startDate && new Date(data.startDate) >= now;
      }
      return true;
    });

  const sortedPosts = [...(filteredPosts || [])].sort((a, b) =>
    sortBy === "latest"
      ? new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      : new Date(a.startDate).getTime() - new Date(b.startDate).getTime()
  );

  if (error)
    return (
      <p className="flex justify-center items-center min-h-screen text-red-500 text-center">
        Error fetching posts
      </p>
    );

  const handleDeleteConfirm = async () => {
    if (!deletingPostId) return;
    await eventsActions.deleteEvent(deletingPostId);
    toast.success("Event deleted successfully!");
    queryClient.invalidateQueries({ queryKey: ["events"] });
  };

  return (
    <div className="flex flex-col min-h-screen p-4 sm:p-6">
      {/* Search & Sort */}
        <EventManager onSearch={setSearchTerm} />
      

      <div className="px-6 mt-4 flex gap-2 items-center">
        <span className="text-white font-semibold">Sort:</span>
        <button
          className={`px-4 py-2 rounded text-sm transition ${
            sortBy === "latest"
              ? "bg-blue-600 text-white"
              : "bg-gray-300 text-gray-800"
          } hover:bg-blue-700`}
          onClick={() => setSortBy("latest")} // No change needed here, this is not the source of the error.
        >
          Latest
        </button>
        <button
          className={`px-4 py-2 rounded text-sm transition ${
            sortBy === "upcoming"
              ? "bg-blue-600 text-white"
              : "bg-gray-300 text-gray-800"
          } hover:bg-blue-700`}
          onClick={() => setSortBy("upcoming")}
        >
          Upcoming
        </button>
      </div>

      {/* Desktop Table */}
      <div className="hidden sm:block w-full overflow-x-auto p-4 mt-4 bg-white/10 backdrop-blur-md rounded-xl shadow-lg border border-white/20">
        <table className="w-full border-collapse text-white">
          <thead>
            <tr className="border-b border-white/30">
              <th className="p-3 text-left">Image</th>
              <th className="p-3 text-left">Name</th>
              <th className="p-3 text-left">Details</th>
              <th className="p-3 text-left">Event Date</th>
              <th className="p-3 text-right">Actions</th>
            </tr>
          </thead>

          {!isLoading && (
            <tbody>
              {sortedPosts?.map((data, index) => (
                <motion.tr
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                key={data.id}
                className="border-b border-white/20 hover:bg-white/20 transition hidden sm:table-row"
              >
                <td className="p-3">
                  {data?.mainImage ? (
                    <Image
                      src={
                        data.mainImage.startsWith("http")
                          ? data.mainImage
                          : "/fallback.png"
                      }
                      width={80}
                      height={80}
                      alt="event image"
                      loading="lazy"
                      className="object-cover rounded w-20 h-20"
                    />
                  ) : (
                    <div className="w-20 h-20 bg-gray-300 rounded flex items-center justify-center text-gray-500 text-xs">
                      No Image
                    </div>
                  )}
                </td>
                <td className="p-3 max-w-[150px] overflow-hidden text-ellipsis">
                  <div className="break-words">{data.name}</div>
                </td>

                <td className="hidden sm:table-cell p-3 text-ellipsis overflow-hidden max-w-xs">
                  {data.details.split(" ").slice(0, 20).join(" ") + "..."}
                </td>
                <td className="p-3 whitespace-nowrap">
                  {data.startDate ? (
                    <>
                      <div>
                        {new Date(data.startDate).toLocaleDateString()},
                      </div>
                      <div>{convertToAMPM(data.startTime)}</div>
                    </>
                  ) : (
                    "Unavailable"
                  )}
                </td>
                <td className="p-3 text-right">
                  <div className="inline-flex gap-2 justify-end">
                    <button
                      onClick={() => setEditingPost(data)}
                      className="px-3 py-1 bg-neutral-900 hover:bg-neutral-700 text-white text-sm rounded-md transition-all duration-200 shadow-sm flex items-center gap-1"
                    >
                      ✏️ Edit
                    </button>
                    <button
                      onClick={() => setDuplicatingPost(data)}
                      className="px-3 py-1 bg-zinc-600 hover:bg-zinc-500 text-white text-sm rounded-md transition-all duration-200 shadow-sm flex items-center gap-1"
                    >
                      📄 Duplicate
                    </button>
                    <button
                      onClick={() => setDeletingPostId(data.id)}
                      className="px-3 py-1 bg-red-600 hover:bg-red-500 text-white text-sm rounded-md transition-all duration-200 shadow-sm flex items-center gap-1"
                    >
                      🗑️ Delete
                    </button>
                  </div>
                </td>
                </motion.tr>
              ))}
            </tbody>
          )}
        </table>
        {isLoading && <Skeleton />}
      </div>

      {/* Mobile Card View */}
      {!isLoading && 
        <div className="sm:hidden mt-4 space-y-4">
          {sortedPosts?.map((data, index) => (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.001, delay: index * 0.05 }}
            key={data.id}
            className="p-4 bg-white/10 rounded-lg text-white shadow border border-white/10"
          >
            <div className="flex items-center gap-4 mb-3">
              <Image
                src={
                  data?.mainImage && data.mainImage.startsWith("http")
                    ? data.mainImage
                    : "/fallback.png"
                }
                width={80} // Ensure width is always a number
                // Fallback for empty or invalid mainImage
                onError={(e) => {
                  e.currentTarget.src = "/fallback.png";
                }}
                height={80}
                alt="image"
                loading="lazy"
                className="object-cover rounded w-20 h-20 flex-shrink-0"
              />
              <div>
                <div className="font-bold text-lg">{data.name}</div>
                <div className="text-sm text-gray-300">
                  {data.startDate
                    ? new Date(data.startDate).toLocaleDateString()
                    : "Unavailable"}{" "}
                  {data?.startTime
                    ? `• ${convertToAMPM(data.startTime)}`
                    : ""}
                </div>
              </div>
            </div>
            <div className="my-2 text-sm">
              {data.details.split(" ").slice(0, 20).join(" ") + "..."}
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              <button
                onClick={() => setEditingPost(data)}
                className="px-3 py-1 bg-neutral-900 hover:bg-neutral-700 text-white text-sm rounded-md transition-all duration-200 shadow-sm flex items-center gap-1"
              >
                ✏️ Edit
              </button>
              <button
                onClick={() => setDuplicatingPost(data)}
                className="px-3 py-1 bg-zinc-600 hover:bg-zinc-500 text-white text-sm rounded-md transition-all duration-200 shadow-sm flex items-center gap-1"
              >
                📄 Duplicate
              </button>
              <button
                onClick={() => setDeletingPostId(data.id)}
                className="px-3 py-1 bg-red-600 hover:bg-red-500 text-white text-sm rounded-md transition-all duration-200 shadow-sm flex items-center gap-1"
              >
                🗑️ Delete
              </button>
            </div>
          </motion.div>
        ))}
      </div>
 }
 
      {/* Modals */}
      {editingPost && <EventForm event={editingPost} onClose={() => setEditingPost(null)} />}
      {duplicatingPost && (
        <EventForm
          event={{ ...duplicatingPost, id: "" }}
          onClose={() => setDuplicatingPost(null)}
          isDuplicate
        />
      )}
      {deletingPostId && (
        <DeleteConfirmModal
          onConfirm={handleDeleteConfirm}
          onClose={() => setDeletingPostId(undefined)}
          message="Do you really want to delete this event? This action cannot be undone."
        />
      )}
    </div>
  );
}
