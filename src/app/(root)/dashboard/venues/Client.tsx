"use client";
import { useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { IVenue } from "@/types/allTypes";
import Skeleton from "@/components/Skeleton";
import Manager from "./Manager";
import Form from "./Form";
import { venueActions } from "@/server/features/";
import DeleteConfirmModal from "@/components/ui/DeleteConfirmModal";
import toast from "react-hot-toast";
import Image from "next/image";

export default function VenueClient() {
  const { data, error, isLoading } = useQuery({
    queryKey: ["venues"],
    queryFn: venueActions.fetchVenues,
  });

  const queryClient = useQueryClient();
  const [editingPost, setEditingPost] = useState<IVenue | null>(null);
  const [duplicatingPost, setDuplicatingPost] = useState<IVenue | null>(null);
  const [deletingPostId, setDeletingPostId] = useState<string | undefined>();
  const [searchTerm, setSearchTerm] = useState("");

  const filteredPosts = data?.filter(
    (venue: IVenue) =>
      venue.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      venue.location?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleDeleteConfirm = async () => {
    if (!deletingPostId) return;
    try {
      await venueActions.deleteVenue(deletingPostId);
      toast.success("Venue deleted successfully!");
      queryClient.invalidateQueries({ queryKey: ["venues"] });
    } catch (err) {
      console.error("Failed to delete venue:", err);
      toast.error("Failed to delete venue.");
    } finally {
      setDeletingPostId(undefined);
    }
  };

  if (error)
    return (
      <p className="flex w-full m-auto justify-center items-center min-h-screen text-red-500 text-center">
        Error fetching Venues
      </p>
    );

  return (
    <div className="flex flex-col min-h-screen p-4 sm:p-6">
      <Manager onSearch={setSearchTerm} />

      {/* Desktop View */}
      <div className="hidden sm:block w-full overflow-x-auto p-4 mt-4 bg-white/10 backdrop-blur-md rounded-xl shadow-lg border border-white/20">
        <table className="w-full min-w-[700px] border-collapse text-white">
          <thead>
            <tr className="border-b border-white/30 ">
              <th className="p-3 text-left w-24">Image</th>
              <th className="p-3 text-left w-1/5">Name</th>
              <th className="p-3 text-left w-1/4">Location</th>
              <th className="p-3 text-right w-1/3">Actions</th>
            </tr>
          </thead>
          {!isLoading && <tbody>
            {filteredPosts?.map((venue: IVenue) => (
              <tr key={venue.id} className="border-b border-white/20 hover:bg-white/20 transition">
                <td className="p-3 w-16">
                  {venue?.mainImage ? (
                    <Image
                      src={venue.mainImage.startsWith("http") ? venue.mainImage : "/fallback.png"}
                      width={64}
                      height={64}
                      alt="event image"
                      loading="lazy"
                      className="object-cover rounded w-16 h-16"
                    />
                  ) : (
                    <div className="w-16 h-16 bg-gray-300 rounded flex items-center justify-center text-gray-500 text-xs">
                      No Image
                    </div>
                  )}
                </td>
                <td className="p-3 max-w-[150px] overflow-hidden text-ellipsis whitespace-nowrap">{venue.name}</td>
                <td className="p-3">{venue.location}</td>
                <td className="p-3 text-right">
                  <div className="inline-flex gap-2 justify-end">
                    <button
                      onClick={() => setEditingPost(venue)}
                      className="px-3 py-1 bg-neutral-900 hover:bg-neutral-700 text-white text-sm rounded-md transition duration-200 shadow-sm flex items-center gap-1"
                    >
                      ✏️ Edit
                    </button>
                    <button
                      onClick={() => setDuplicatingPost(venue)}
                      className="px-3 py-1 bg-zinc-600 hover:bg-zinc-500 text-white text-sm rounded-md transition duration-200 shadow-sm flex items-center gap-1"
                    >
                      📄 Duplicate
                    </button>
                    <button
                      onClick={() => setDeletingPostId(venue.id)}
                      className="px-3 py-1 bg-rose-600 hover:bg-rose-500 text-white text-sm rounded-md transition duration-200 shadow-sm flex items-center gap-1"
                    >
                      🗑️ Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>}
        </table>
        {isLoading && <Skeleton />}
      </div>

      {/* Mobile View */}
      {!isLoading && <div className="sm:hidden mt-4 space-y-4">
        {filteredPosts?.map((venue: IVenue) => (
          <div key={venue.id} className="p-4 bg-white/10 rounded-lg text-white shadow border border-white/10">
            <div className="flex items-center gap-4 mb-3">
              <div className="w-16 h-16">
                {venue?.mainImage ? (
                  <Image
                    src={venue.mainImage.startsWith("http") ? venue.mainImage : "/fallback.png"}
                    width={64}
                    height={64}
                    alt="event image"
                    loading="lazy"
                    className="object-cover rounded w-16 h-16"
                  />
                ) : (
                  <div className="w-16 h-16 bg-gray-300 rounded flex items-center justify-center text-gray-500 text-xs">
                    No Image
                  </div>
                )}
              </div>
              <div>
                <div className="font-bold text-lg">{venue.name}</div>
                <div className="text-sm text-gray-300">{venue.location}</div>
              </div>
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              <button
                onClick={() => setEditingPost(venue)}
                className="px-3 py-1 bg-neutral-900 hover:bg-neutral-700 text-white text-sm rounded-md transition duration-200 shadow-sm flex items-center gap-1"
              >
                ✏️ Edit
              </button>
              <button
                onClick={() => setDuplicatingPost(venue)}
                className="px-3 py-1 bg-zinc-600 hover:bg-zinc-500 text-white text-sm rounded-md transition duration-200 shadow-sm flex items-center gap-1"
              >
                📄 Duplicate
              </button>
              <button
                onClick={() => setDeletingPostId(venue.id)}
                className="px-3 py-1 bg-rose-600 hover:bg-rose-500 text-white text-sm rounded-md transition duration-200 shadow-sm flex items-center gap-1"
              >
                🗑️ Delete
              </button>
            </div>
          </div>
        ))}
      </div>}

      {/* Modals */}
      {editingPost && <Form data={editingPost} onClose={() => setEditingPost(null)} />}
      {duplicatingPost && (
        <Form data={{ ...duplicatingPost, id: "" }} onClose={() => setDuplicatingPost(null)} isDuplicate={true} />
      )}
      {deletingPostId && (
        <DeleteConfirmModal
          onConfirm={handleDeleteConfirm}
          onClose={() => setDeletingPostId(undefined)}
          message="Do you really want to delete this venue? This action cannot be undone."
        />
      )}
    </div>
  );
}
