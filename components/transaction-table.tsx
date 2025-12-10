import { getTransaction } from "@/lib/data";
import { formatDate } from "@/lib/utils";
import { EditButton } from "@/components/button";
import { DeleteButton } from "@/components/button";

const TransactionTable = async ({query, currentPage}: {
    query:string;
    currentPage:number
}) => {
    const transactions = await getTransaction(query, currentPage);
    return (
        <table className="w-full text-sm text-left text-gray-500">
            <thead className="text-sm text-gray-700 uppercase bg-gray-50">
                <tr>
                    <th className="py-3 px-6">number</th>
                    <th className="py-3 px-6">karyawan</th>
                    <th className="py-3 px-6">metode pembayaran</th>
                    <th className="py-3 px-6">waktu transaksi</th>
                    <th className="py-3 px-6 text-center">Actions</th>
                </tr>
            </thead>
            <tbody>
                {transactions.map((transaction: typeof transactions[0], index: number) => (
                    <tr key={index} className="border-b border-gray-300">
                    <td className="py-3 px-6">{index + 1}</td>
                    <td className="py-3 px-6">{transaction.employee}</td>
                    <td className="py-3 px-6">{transaction.method}</td>
                    <td className="py-3 px-6">{formatDate(transaction.updatedAt.toString())}</td>
                    <td className="flex justify-center gap-1 p-1 py-3">
                        <EditButton id={transaction.id}></EditButton>
                        <DeleteButton id={transaction.id}></DeleteButton>
                    </td>
                </tr>
                ))}
                
            </tbody>
        </table>
    );
};

export default TransactionTable;
