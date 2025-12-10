"use client";

import clsx from "clsx";
import Link from "next/link";
import { useFormStatus } from "react-dom";
import { IoAddSharp, IoPencil, IoTrashOutline } from "react-icons/io5";
import { deleteTransaction } from "@/lib/actions";
import { useActionState } from "react";

export const CreateButton = () => {
    return (
        <Link
            href="/transaction/create"
            className="inline-flex items-center space-x-1 text-white bg-blue-700 hover:bg-blue-800 px-5 py-[9px] text-sm">
            <IoAddSharp size={20}></IoAddSharp>
            ADD
        </Link>
    );
};
export const EditButton = ({ id }: { id: string }) => {
    return (
        <Link
            href={`/transaction/edit/${id}`}
            className="rounded-sm border p-1 hover:bg-gray-400">
            <IoPencil size={20}></IoPencil>
        </Link>
    );
};
export const DeleteButton = ({ id }: { id: string }) => {
    const deleteTransactionById = deleteTransaction.bind(null, id);
    const [state, formAction] = useActionState(deleteTransactionById, null);
    

    return (
        <form action={formAction}>
        <button className="rounded-sm border p-1 hover:bg-red-600 ">
            <IoTrashOutline size={20}></IoTrashOutline>
        </button>
        </form>
    );
};

export const SubmitButton = ({ label }: { label: string }) => {
    const { pending } = useFormStatus();

    const className = clsx(
        "text-white bg-blue-700 hover:bg-blue-800 font-medium rounded-sm text-sm w-full px-5 py-3 text-center",
        { "opacity-50 cursor-progress": pending }
    );

    return (
        <button disabled={pending} type="submit" className={className}>
            {label === "save" ? (
                <span>{pending ? "Lagi diproses sayang..." : "Save"}</span>
            ) : (
                <span>{pending ? "Tunggu ya..." : "Update"}</span>
            )}
        </button>
    );
};
