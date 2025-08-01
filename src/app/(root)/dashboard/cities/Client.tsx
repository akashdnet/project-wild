"use client";
import { useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import Skeleton from "@/components/Skeleton";
import Manager from "./Manager";
import Form from "./Form";
import { citiesActions } from "@/server/features/";
import DeleteConfirmModal from "@/components/ui/DeleteConfirmModal";
import toast from "react-hot-toast";
import Image from "next/image";
import { ICities } from "@/server/features/cities/cities.interface";

export default function VenueClient() {
  const { data, error, isLoading } = useQuery({
    queryKey: ["cities"],
    queryFn: citiesActions.fetchCities,
  });

  const queryClient = useQueryClient();
  const [editingPost, setEditingPost] = useState<ICities | null>(null);
  const [duplicatingPost, setDuplicatingPost] = useState<ICities | null>(null);
  const [deletingPostId, setDeletingPostId] = useState<string | undefined>();
  const [searchTerm, setSearchTerm] = useState("");

  const filteredPosts = data?.filter(
    (venue: ICities) =>
      venue.title?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleDeleteConfirm = async () => {
    if (!deletingPostId) return;
    try {
      await citiesActions.deleteCities(deletingPostId);
      toast.success("City deleted successfully!");
      queryClient.invalidateQueries({ queryKey: ["cities"] });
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
        Error fetching Cities
      </p>
    );

  return (
    <div className="flex flex-col min-h-screen p-4 sm:p-6">
      <Manager onSearch={setSearchTerm} />

      {/* Desktop Table */}
      <div className="hidden sm:block w-full overflow-x-auto p-4 mt-4 bg-white/10 backdrop-blur-md rounded-xl shadow-lg border border-white/20">
        <table className="w-full min-w-[700px] border-collapse text-white">
          <thead>
            <tr className="border-b border-white/30">
              <th className="p-3 text-left">Title</th>
              <th className="p-3 text-right">Actions</th>
            </tr>
          </thead>
         {!isLoading && <tbody>
            {filteredPosts?.map((city: ICities) => (
              <tr
                key={city.id}
                className="border-b border-white/20 hover:bg-white/20 transition"
              >
                <td className="p-3 max-w-[150px] overflow-hidden text-ellipsis break-words">
                  {city.title}
                </td>
                <td className="p-3 text-right">
                  <div className="inline-flex gap-2 justify-end">
                    <button
                      onClick={() => setEditingPost(city)}
                      className="px-3 py-1 bg-neutral-900 hover:bg-neutral-700 text-white text-sm rounded-md shadow-sm flex items-center gap-1"
                    >
                      ✏️ Edit
                    </button>
                    <button
                      onClick={() => setDuplicatingPost(city)}
                      className="px-3 py-1 bg-zinc-600 hover:bg-zinc-500 text-white text-sm rounded-md shadow-sm flex items-center gap-1"
                    >
                      📄 Duplicate
                    </button>
                    <button
                      onClick={() => setDeletingPostId(city.id)}
                      className="px-3 py-1 bg-rose-600 hover:bg-rose-500 text-white text-sm rounded-md shadow-sm flex items-center gap-1"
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
        {filteredPosts?.map((city: ICities) => (
          <div
            key={city.id}
            className="p-4 bg-white/10 rounded-lg text-white shadow border border-white/10"
          >
            <div className="font-bold text-lg">{city.title}</div>
            <div className="mt-4 flex flex-row gap-2 justify-end">
              <button
                onClick={() => setEditingPost(city)}
                className="px-3 py-1 bg-neutral-900 hover:bg-neutral-700 text-white text-sm rounded-md shadow-sm flex items-center gap-1"
              >
                ✏️ Edit
              </button>
              <button
                onClick={() => setDuplicatingPost(city)}
                className="px-3 py-1 bg-zinc-600 hover:bg-zinc-500 text-white text-sm rounded-md shadow-sm flex items-center gap-1"
              >
                📄 Duplicate
              </button>
              <button
                onClick={() => setDeletingPostId(city.id)}
                className="px-3 py-1 bg-rose-600 hover:bg-rose-500 text-white text-sm rounded-md shadow-sm flex items-center gap-1"
              >
                🗑️ Delete
              </button>
            </div>
          </div>
        ))}
      </div>}

      {/* Modals */}
      {editingPost && (
        <Form data={editingPost} onClose={() => setEditingPost(null)} />
      )}
      {duplicatingPost && (
        <Form
          data={{ ...duplicatingPost, id: "" }}
          onClose={() => setDuplicatingPost(null)}
          isDuplicate={true}
        />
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
