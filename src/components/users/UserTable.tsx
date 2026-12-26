"use client";

import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { useState } from "react";
import Avatar from "@/components/ui/Avatar";
import FilterBar from "@/components/ui/FilterBar";
import Notice from "@/components/ui/Notice";
import Pagination from "@/components/ui/Pagination";
import { api } from "@/lib/api";
import type { UserStatus } from "@/lib/constants";
import type { Page, User } from "@/lib/types";
import UserActions from "./UserActions";

const filters: { value: UserStatus | ""; label: string }[] = [
  { value: "", label: "All" },
  { value: "active", label: "Active" },
  { value: "blocked", label: "Blocked" },
];

export default function UserTable({ currentUserId }: { currentUserId: string }) {
  const [status, setStatus] = useState<UserStatus | "">("");
  const [page, setPage] = useState(1);
  const { data, error, isPending, refetch } = useQuery({
    queryKey: ["users", status, page],
    queryFn: () => api<Page<User>>(`/users?page=${page}&limit=10${status && `&status=${status}`}`),
    placeholderData: keepPreviousData,
  });

  // Blocking the last user on a filtered page would otherwise leave it empty.
  if (data && !data.items.length && page > 1 && data.pages < page) setPage(Math.max(1, data.pages));

  return (
    <>
      <div className="mb-5">
        <FilterBar
          label="Filter by status"
          options={filters}
          value={status}
          onChange={(value) => {
            setStatus(value);
            setPage(1);
          }}
        />
      </div>
      {isPending ? (
        <div className="skeleton h-72" aria-label="Loading users" />
      ) : error ? (
        <Notice title="Could not load the users">
          <button className="btn btn-primary" onClick={() => refetch()}>
            Try again
          </button>
        </Notice>
      ) : data.items.length ? (
        <>
          <div className="border-base-300 bg-base-100 rounded-box overflow-x-auto border">
            <table className="table">
              <thead className="bg-base-200 text-base-content text-sm">
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Role</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {data.items.map((user) => (
                  <tr key={user.id}>
                    <td>
                      <div className="flex items-center gap-3">
                        <Avatar name={user.name} src={user.image} />
                        <span className="font-semibold">{user.name}</span>
                      </div>
                    </td>
                    <td>{user.email}</td>
                    <td className="capitalize">{user.role}</td>
                    <td>
                      <span
                        className={`rounded-md px-2.5 py-1 text-sm font-semibold capitalize ${
                          user.status === "active"
                            ? "bg-success/15 text-success"
                            : "bg-error/10 text-error"
                        }`}
                      >
                        {user.status}
                      </span>
                    </td>
                    <td>{user.id === currentUserId ? "You" : <UserActions user={user} />}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <Pagination page={page} pages={data.pages} onChange={setPage} />
        </>
      ) : (
        <Notice title="No users with this status" />
      )}
    </>
  );
}
