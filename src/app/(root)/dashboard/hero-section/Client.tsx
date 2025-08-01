"use client";

import { useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { hSectionActions } from "@/server/features";

import Manager from "./Manager";
import Form from "./Form";
import Image from "next/image";
import Skeleton from "@/components/Skeleton";
import toast from "react-hot-toast";
import DeleteConfirmModal from "@/components/ui/DeleteConfirmModal";

export default function VenueClient() {
  let { data, error, isLoading } = useQuery({
    queryKey: ["hero-section"],
    queryFn: hSectionActions.fetchHSection,
  });

  const [editingPost, setEditingPost] = useState(null);
  const [duplicatingPost, setDuplicatingPost] = useState(null);
  const [deletingPostId, setDeletingPostId] = useState<string | undefined>(
    undefined
  );
  const [searchTerm, setSearchTerm] = useState("");

  // data = []
  // Filter posts based on search term
  const filteredPosts = data?.filter((event: any) =>
    event.main_title?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const queryClient = useQueryClient();

  const handleDeleteConfirm = async () => {
    if (!deletingPostId) return;
    await hSectionActions.deleteHSection(deletingPostId);
    toast.success("Event deleted successfully!");
    queryClient.invalidateQueries({ queryKey: ["events"] });
  };


  if (error)
    return (
      <p className="flex w-full m-auto justify-center items-center min-h-screen text-red-500 text-center">
        Error fetching Hero Section
      </p>
    );

  return (
    <div className="flex flex-col min-h-screen p-4 sm:p-6">
      <Manager onSearch={setSearchTerm} />

      <div className="hidden sm:block w-full p-6 bg-white/10 backdrop-blur-md rounded-xl shadow-lg border border-white/20 mt-6">
        <table className="w-full border-collapse text-white">
          <thead>
            <tr className="border-b border-white/30">
              <th className="p-3 text-left">Activation</th>
              <th className="p-3 text-left">Image</th>
              <th className="p-3 text-left">Title</th>
              <th className="p-3 text-right">Actions</th>
            </tr>
          </thead>
          {!isLoading && <tbody>
            {filteredPosts?.map((event: any) => (
              <tr
                key={event.id}
                className="border-b border-white/20 hover:bg-white/20 transition"
              >
                <td className="p-2">{event?.isActive ? "True" : "False"}</td>
                <td className="p-2">
                  {event?.feature_image ? (
                    <Image
                      src={
                        event.feature_image.startsWith("http")
                          ? event.feature_image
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
                <td className="p-2">{event.main_title}</td>
                <td className="p-3 text-right">
                  <div className="inline-flex gap-2 justify-end">
                    <button
                      onClick={() => setEditingPost(event)}
                      className="px-3 py-1 bg-neutral-900 hover:bg-neutral-700 text-white text-sm rounded-md transition-all duration-200 shadow-sm flex items-center gap-1"
                    >
                      ✏️ Edit
                    </button>
                    <button
                      onClick={() => setDuplicatingPost(event)}
                      className="px-3 py-1 bg-zinc-600 hover:bg-zinc-500 text-white text-sm rounded-md transition-all duration-200 shadow-sm flex items-center gap-1"
                    >
                      📄 Duplicate
                    </button>
                    <button
                      onClick={() => setDeletingPostId(event.id)}
                      className="px-3 py-1 bg-red-600 hover:bg-red-500 text-white text-sm rounded-md transition-all duration-200 shadow-sm flex items-center gap-1"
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

      {/* Mobile Card View */}
      {!isLoading && <div className="sm:hidden mt-4 space-y-4">
        {filteredPosts?.map((event: any) => (
          <div
            key={event.id}
            className="p-4 bg-white/10 rounded-lg text-white shadow border border-white/10"
          >
            <div className="flex items-center gap-4 mb-3">
              {event?.feature_image ? (
                <Image
                  src={
                    event.feature_image.startsWith("http")
                      ? event.feature_image
                      : "/fallback.png"
                  }
                  width={80}
                  height={80}
                  alt="event image"
                  loading="lazy"
                  className="object-cover rounded w-20 h-20 flex-shrink-0"
                />
              ) : (
                <div className="w-20 h-20 bg-gray-300 rounded flex items-center justify-center text-gray-500 text-xs flex-shrink-0">
                  No Image
                </div>
              )}
              <div>
                <div className="font-bold text-lg">{event.main_title}</div>
                <div className="text-sm text-gray-300">
                  Activation: {event?.isActive ? "True" : "False"}
                </div>
              </div>
            </div>
            <div className="mt-4 flex flex-row gap-2">
              <button
                onClick={() => setEditingPost(event)}
                className="px-3 py-1 bg-neutral-900 hover:bg-neutral-700 text-white text-sm rounded-md transition-all duration-200 shadow-sm flex items-center gap-1"
              >
                ✏️ Edit
              </button>
              <button
                onClick={() => setDuplicatingPost(event)}
                className="px-3 py-1 bg-zinc-600 hover:bg-zinc-500 text-white text-sm rounded-md transition-all duration-200 shadow-sm flex items-center gap-1"
              >
                📄 Duplicate
              </button>
              <button
                onClick={() => setDeletingPostId(event.id)}
                className="px-3 py-1 bg-red-600 hover:bg-red-500 text-white text-sm rounded-md transition-all duration-200 shadow-sm flex items-center gap-1"
              >
                🗑️ Delete
              </button>
            </div>
          </div>
        ))}
      </div>}

      {editingPost && (
        <Form data={editingPost} onClose={() => setEditingPost(null)} />
      )}
      {duplicatingPost && (
        <Form
          data={duplicatingPost}
          onClose={() => setDuplicatingPost(null)}
          isDuplicate={true}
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
