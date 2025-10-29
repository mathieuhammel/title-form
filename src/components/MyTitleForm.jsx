import { useState } from "react";

function MyTitleForm() {
	const [title, setTitle] = useState("Awesome Title");

	const handleTitleChange = (e) => {
		let newTitle = e.target.value;

		if (newTitle.includes("*")) {
			newTitle = newTitle.replace(/\*/g, "");
		}

		setTitle(newTitle);
	};

	return (
		<header>
			<h1>{title}</h1>
			<label htmlFor="title">Title :</label>
			<input
				id="title"
				type="text"
				value={title}
				onChange={handleTitleChange}
			/>
		</header>
	);
}

export default MyTitleForm;
