import { useState } from "react";

function EmployeeForm() {
	const statusOptions = [
		{
			value: "desactive",
			label: "Desactive",
		},
		{
			value: "active",
			label: "Active",
		},
	];

	const [formData, setFormData] = useState({
		firstName: "",
		lastName: "",
		street: "",
		email: "",
		status: "",
		state: "",
		contact1: "",
		contact2: "",
		city: "",
		zip: "",
	});

	const [formErrors, setFormErrors] = useState({});
	function validateForm() {
		const newErrors = {};
		if (!formData.firstName.trim()) {
			newErrors.firstName = "First Name is required";
		}
		if (!formData.lastName.trim()) {
			newErrors.lastName = "Last Name is required";
		}
		if (!formData.street.trim()) {
			newErrors.street = "Street is required";
		}
		if (!formData.email.trim()) {
			newErrors.email = "Email is required";
		} else if (!/^[\w-.]+@([\w-]+\.)+[\w-]{2,4}$/.test(formData.email)) {
			newErrors.email = "Email is invalid";
		}
		if (!formData.status.trim()) {
			newErrors.status = "Status is required";
		}
		if (!formData.state.trim()) {
			newErrors.state = "State is required";
		}
		if (!formData.contact1.trim()) {
			newErrors.contact1 = "Contact #1 is required";
		}
		if (!formData.contact2.trim()) {
			newErrors.contact2 = "Contact #2 is required";
		}
		if (!formData.city.trim()) {
			newErrors.city = "City is required";
		}
		if (!formData.zip.trim()) {
			newErrors.zip = "Zip is required";
		}
		setFormErrors(newErrors);
		return Object.keys(newErrors).length === 0;
	}

	const handleChange = (e) => {
		setFormData({
			...formData,
			[e.target.name]: e.target.value,
		});
	};

	const handleSubmit = (e) => {
		e.preventDefault();
		if (!validateForm()) return;
		console.log(formData);
	};

	return (
		<div className="min-h-screen bg-blue-200 flex items-center justify-center p-5">
			<div className="bg-white w-full max-w-6xl p-8 rounded-3xl shadow-lg ">
				<h1 className="text-3xl font-bold mb-8">Employee Information</h1>

				<form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
					<div className="input-group flex flex-col gap-2">
						<label className="font-medium block">
							First Name<span className="text-red-500 px-1">*</span>
						</label>
						<input type="text" name="firstName" placeholder="First Name" value={formData.firstName} onChange={handleChange} className="border p-3 rounded-lg" />
						{formErrors.firstName && <span className="text-red-500 text-sm">{formErrors.firstName}</span>}
					</div>

					<div className="input-group flex flex-col gap-2">
						<label className="font-medium block">
							Last Name<span className="text-red-500 px-1">*</span>
						</label>
						<input type="text" name="lastName" placeholder="Last Name" value={formData.lastName} onChange={handleChange} className="border p-3 rounded-lg" />
						{formErrors.lastName && <span className="text-red-500 text-sm">{formErrors.lastName}</span>}
					</div>

					<div className="input-group flex flex-col gap-2">
						<label className="font-medium block">
							Street<span className="text-red-500 px-1">*</span>
						</label>
						<input type="text" name="street" placeholder="Street" value={formData.street} onChange={handleChange} className="border p-3 rounded-lg" />
						{formErrors.street && <span className="text-red-500 text-sm">{formErrors.street}</span>}
					</div>

					<div className="input-group flex flex-col gap-2">
						<label className="font-medium block">
							Email Address<span className="text-red-500 px-1">*</span>
						</label>
						<input type="email" name="email" placeholder="Email Address" value={formData.email} onChange={handleChange} className="border p-3 rounded-lg" />
						{formErrors.email && <span className="text-red-500 text-sm">{formErrors.email}</span>}
					</div>

					<div className="input-group flex flex-col gap-2">
						<label className="font-medium block">
							Status<span className="text-red-500 px-1">*</span>
						</label>
						<select name="status" value={formData.status} onChange={handleChange} className="border p-3 rounded-lg">
							<option hidden>Select Status</option>
							{statusOptions.map((option) => (
								<option key={option.value} value={option.value}>
									{option.label}
								</option>
							))}
						</select>
						{formErrors.status && <span className="text-red-500 text-sm">{formErrors.status}</span>}
					</div>

					<div className="input-group flex flex-col gap-2">
						<label className="font-medium block">
							State<span className="text-red-500 px-1">*</span>
						</label>
						<input type="text" name="state" placeholder="State" value={formData.state} onChange={handleChange} className="border p-3 rounded-lg" />
						{formErrors.state && <span className="text-red-500 text-sm">{formErrors.state}</span>}
					</div>

					<div className="input-group flex flex-col gap-2">
						<label className="font-medium block">
							Contact #1<span className="text-red-500 px-1">*</span>
						</label>
						<input type="text" name="contact1" placeholder="Contact #1" value={formData.contact1} onChange={handleChange} className="border p-3 rounded-lg" />
						{formErrors.contact1 && <span className="text-red-500 text-sm">{formErrors.contact1}</span>}
					</div>

					<div className="input-group flex flex-col gap-2">
						<label className="font-medium block">
							Contact #2<span className="text-red-500 px-1">*</span>
						</label>
						<input type="text" name="contact2" placeholder="Contact #2" value={formData.contact2} onChange={handleChange} className="border p-3 rounded-lg" />
						{formErrors.contact2 && <span className="text-red-500 text-sm">{formErrors.contact2}</span>}
					</div>

					<div className="grid grid-cols-2 gap-4">
						<div className="flex flex-col gap-2">
							<label className="font-medium block">
								City<span className="text-red-500 px-1">*</span>
							</label>
							<input type="text" name="city" placeholder="City" value={formData.city} onChange={handleChange} className="w-full border p-3 rounded-lg" />
							{formErrors.city && <span className="text-red-500 text-sm">{formErrors.city}</span>}
						</div>

						<div className="flex flex-col gap-2">
							<label className="font-medium block">
								Zip<span className="text-red-500 px-1">*</span>
							</label>
							<input type="text" name="zip" placeholder="Zip" value={formData.zip} onChange={handleChange} className="w-full border p-3 rounded-lg" />
							{formErrors.zip && <span className="text-red-500 text-sm">{formErrors.zip}</span>}
						</div>
					</div>

					<div className="mt-5">
						<button type="submit" className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700">
							Save Employee
						</button>
					</div>
				</form>
			</div>
		</div>
	);
}

export default EmployeeForm;
