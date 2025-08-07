import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import { Container, Card, Col, Row, Button, Spinner } from 'react-bootstrap';

const RecipeDetails = () => {
    const { id } = useParams();
    const [recipe, setRecipe] = useState(null);
    const [loading, setLoading] = useState(true);
    const [showAllIngredients, setShowAllIngredients] = useState(false);
    const [showAllInstructions, setShowAllInstructions] = useState(false);

    useEffect(() => {
        axios
            .get(`https://dummyjson.com/recipes/${id}`)
            .then(response => {
                setRecipe(response.data);
                setLoading(false);
            })
            .catch(error => {
                console.error('Error fetching recipe:', error);
                setLoading(false);
            });
    }, [id]);

    if (loading) {
        return (
            <div className="text-center mt-5">
                <Spinner animation="border" variant="primary" />
            </div>
        );
    }

    if (!recipe) {
        return (
            <Container className="mt-5 text-center">
                <h4>Recipe not found.</h4>
                <Link to="/">
                    <Button variant="primary" className="mt-3">Go Back</Button>
                </Link>
            </Container>
        );
    }

    return (
        <Container className="mt-5">
            <Col xs={12} className="mb-4">
                <Card className='p-3'>
                    <Row>
                        <Col xs={12} sm={6} className="mb-0 mb-sm-4 d-flex justify-content-center align-items-center">
                            <Card.Img variant="top" className='rounded-3' src={recipe.image} alt={recipe.name} />
                        </Col>
                        <Col xs={12} sm={6} className="mb-0 mb-sm-4 d-flex justify-content-center align-items-center">
                            <Card.Body>
                                <Card.Title className='mb-3'>{recipe.name}</Card.Title>
                                <Card.Text><strong>Prep Time:</strong> {recipe.prepTimeMinutes} minutes</Card.Text>
                                <Card.Text><strong>Cook Time:</strong> {recipe.cookTimeMinutes} minutes</Card.Text>
                                {/* <Card.Text><strong>Servings:</strong> {recipe.servings}</Card.Text> */}
                                <Card.Text>
                                    <strong>Ingredients:</strong>
                                    <ul>
                                        {(showAllIngredients ? recipe.ingredients : recipe.ingredients.slice(0, 2)).map((item, idx) => (
                                            <li key={idx}>{item}</li>
                                        ))}
                                    </ul>
                                    {recipe.ingredients.length > 2 && (
                                        <Button
                                            variant="outline-dark"
                                            size="sm"
                                            className="mt-2 px-3 rounded-2 shadow-sm fw-semibold"
                                            onClick={() => setShowAllIngredients(prev => !prev)}
                                        >
                                            {showAllIngredients ? 'Show Less' : 'Read More'}
                                        </Button>
                                    )}
                                </Card.Text>
                                <Card.Text>
                                    <strong>Instructions:</strong>
                                    <ol>
                                        {(showAllInstructions ? recipe.instructions : recipe.instructions.slice(0, 2)).map((step, idx) => (
                                            <li key={idx}>{step}</li>
                                        ))}
                                    </ol>
                                    {recipe.instructions.length > 2 && (
                                        <Button
                                            variant="outline-dark"
                                            size="sm"
                                            className="mt-2 px-3 rounded-2 shadow-sm fw-semibold"
                                            onClick={() => setShowAllInstructions(prev => !prev)}
                                        >
                                            {showAllInstructions ? 'Show Less' : 'Read More'}
                                        </Button>
                                    )}
                                </Card.Text>
                                <Link to="/">
                                    <Button variant="secondary" className='mt-4'>← Back to Recipes</Button>
                                </Link>
                            </Card.Body>
                        </Col>
                    </Row>
                </Card>
            </Col>
        </Container >
    );
};

export default RecipeDetails;
