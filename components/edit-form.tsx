"use client";
import { SubmitButton } from "@/components/button";
import { updateTransaction } from "@/lib/actions";
import type { Transaction } from "@/prisma/generated/client";
import { useActionState } from "react";


const UpdateForm = ({ transaction }: { transaction: Transaction }) => {
    const updateTransactionById = updateTransaction.bind(null, transaction.id)
    const [state, formAction] = useActionState(updateTransactionById, null);

    return (
        <div>
            <form action={formAction}>
                <div className="mb-5">
                    <label
                        htmlFor="employee"
                        className="block text-sm font-medium text-gray-900">
                        Name
                    </label>
                    <input
                        defaultValue={transaction.employee}
                        type="text"
                        name="employee"
                        id="employee"
                        className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-sm focus:ring-blue-500 block w-full p-2.5"
                        placeholder="employee name"
                    />
                    <div id="name-error" aria-live="polite" aria-atomic="true">
                        <p className="mt-2 text-sm text-red-500">
                            {state?.Error?.employee}
                        </p>
                    </div>
                    <div
                        id="message-error"
                        aria-live="polite"
                        aria-atomic="true">
                        <p className="mt-2 text-sm text-red-500">
                            {state?.message}
                        </p>
                    </div>
                </div>
                <div className="mb-5">
                    <label
                        htmlFor="method"
                        className="block text-sm font-medium text-gray-900">
                        Method
                    </label>
                    <input
                        defaultValue={transaction.method}
                        type="text"
                        name="method"
                        id="method"
                        className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-sm focus:ring-blue-500 block w-full p-2.5"
                        placeholder="transaction method"
                    />
                    <div id="name-error" aria-live="polite" aria-atomic="true">
                        <p className="mt-2 text-sm text-red-500">
                            {state?.Error?.method}
                        </p>
                    </div>
                    <div
                        id="message-error"
                        aria-live="polite"
                        aria-atomic="true">
                        <p className="mt-2 text-sm text-red-500">
                            {state?.message}
                        </p>
                    </div>
                </div>
                <SubmitButton label="Update"></SubmitButton>
            </form>
        </div>
    );
};

export default UpdateForm;
