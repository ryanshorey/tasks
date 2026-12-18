import React from "react";
import { Button, Container, Row, Col } from "react-bootstrap";
import computer from "./computer.svg";
import "./App.css";
import { ChangeType } from "./components/ChangeType";
import { RevealAnswer } from "./components/RevealAnswer";
import { TwoDice } from "./components/TwoDice";
import { Counter } from "./components/Counter";
import { DoubleHalf } from "./bad-components/DoubleHalf";
import { ColoredBox } from "./bad-components/ColoredBox";
import { ChooseTeam } from "./bad-components/ChooseTeam";
import { CheckAnswer } from "./form-components/CheckAnswer";
import { EditMode } from "./form-components/EditMode";
import { MultipleChoiceQuestion } from "./form-components/MultipleChoiceQuestion";

function App(): React.JSX.Element {
    return (
        <div className="App">
            <header className="App-header">
                UM COS420 with React Hooks and TypeScript
            </header>

            <p>
                Edit <code>src/App.tsx</code> and save. This page will
                automatically reload. Ryan Shorey Hello World
            </p>

            <h1>My React Application</h1>

            <img src={computer} alt="A computer monitor" />

            <ul>
                <li>HTML</li>
                <li>CSS</li>
                <li>TypeScript</li>
            </ul>

            <Button onClick={() => console.log("Hello World!")}>
                Log Hello World
            </Button>

            <Container>
                <Row>
                    <Col>
                        <div
                            style={{
                                width: "100px",
                                height: "50px",
                                backgroundColor: "red",
                            }}
                        />
                    </Col>
                    <Col>
                        <div
                            style={{
                                width: "100px",
                                height: "50px",
                                backgroundColor: "red",
                            }}
                        />
                    </Col>
                </Row>
            </Container>

            <hr />
            <Counter />
            <hr />
            <RevealAnswer />
            <hr />
            <TwoDice />
            <hr />
            <ChangeType />
            <hr />
            <DoubleHalf />
            <hr />
            <ChooseTeam />
            <hr />
            <ColoredBox />
            <hr />
            <CheckAnswer expectedAnswer="42" />
            <hr />
            <EditMode />
            <hr />
            <MultipleChoiceQuestion
                options={["a", "b", "c"]}
                expectedAnswer="b"
            />
        </div>
    );
}

export default App;
