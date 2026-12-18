import React, { useState } from "react";
import { Form } from "react-bootstrap";

export function EditMode(): React.JSX.Element {
    const [editing, setEditing] = useState<boolean>(false);
    const [name, setName] = useState<string>("Your Name");
    const [isStudent, setIsStudent] = useState<boolean>(true);

    return (
        <div>
            <h3>Edit Mode</h3>

            <Form.Check
                type="switch"
                id="edit-mode-switch"
                label="Edit Mode"
                checked={editing}
                onChange={(event) => setEditing(event.target.checked)}
            />

            {editing ?
                <div>
                    <Form.Group controlId="edit-name">
                        <Form.Label>Name:</Form.Label>
                        <Form.Control
                            type="text"
                            value={name}
                            onChange={(event) => setName(event.target.value)}
                        />
                    </Form.Group>

                    <Form.Check
                        type="checkbox"
                        id="student-checkbox"
                        label="Is a student"
                        checked={isStudent}
                        onChange={(event) => setIsStudent(event.target.checked)}
                    />
                </div>
            :   <div>
                    {name} is {isStudent ? "a student" : "not a student"}.
                </div>
            }
        </div>
    );
}
