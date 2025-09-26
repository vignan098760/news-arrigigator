export default function Register() {
return (
<div className="max-w-md mx-auto bg-white shadow-lg rounded-2xl p-8">
<h1 className="text-2xl font-bold mb-6">Register</h1>
<form className="space-y-4">
<input type="text" placeholder="Name" className="w-full border rounded-lg p-3" />
<input type="email" placeholder="Email" className="w-full border rounded-lg p-3" />
<input type="password" placeholder="Password" className="w-full border rounded-lg p-3" />
<button className="w-full bg-blue-500 hover:bg-blue-600 text-white py-2 rounded-lg">
Register
</button>
</form>
</div>
);
}