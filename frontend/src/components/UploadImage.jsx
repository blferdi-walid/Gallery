import axios from "axios";
import React, { useState } from "react";

export default function UploadImage({ onClose }) {
	const [selectedFile, setSelectedFile] = useState(null);
	const onFileChange = (event) => {
		setSelectedFile(event.target.files[0]);
	};
	
	const handleSubmit = (e) => {
		e.preventDefault();
		// ...upload logic...
		const formData = new FormData();
		formData.append(
			"myFile",
			selectedFile,
			selectedFile.name
		);
		console.log(selectedFile);
		axios.post("api/uploadfile", formData);
		
		// Close the upload component after successful upload
		if (onClose) {
			onClose();
		}
	};
	const fileData = () => {
		if (selectedFile) {
			return (
				<div className="text-blue-300">
					<h2>File Details:</h2>
					<p>File Name: {selectedFile.name}</p>
					<p>File Type: {selectedFile.type}</p>
					<p>
						Last Modified: {selectedFile.lastModifiedDate.toDateString()}
					</p>
				</div>
			);
		} else {
			return (
				<div>
					<br />
					<h4 className="text-blue-300" >Choose before Pressing the Upload button</h4>
				</div>
			);
		}
	};

	return (
		<div>
			<h1 className="text-blue-400">GeeksforGeeks</h1>
			<h3>File Upload using React!</h3>
			<div>
				<input className="text-blue-300" type="file" onChange={onFileChange} />
				<button className="text-blue-300" onClick={handleSubmit}>Upload!</button>
			</div>
			{fileData()}
		</div>
	);
}