import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Container, Row, Col, Form, Card, Button, Spinner, Alert } from 'react-bootstrap';
import 'bootstrap/dist/css/bootstrap.min.css';
import { debounce } from 'lodash';
import { Link } from 'react-router-dom';

const RecipeFinder = () => {
    const [recipes, setRecipes] = useState([]);
    const [filteredRecipes, setFilteredRecipes] = useState([]);
    const [query, setQuery] = useState('');
    const [loading, setLoading] = useState(true);

    // Fetch recipes once
    useEffect(() => {
        axios
            .get('https://dummyjson.com/recipes')
            .then(response => {
                setRecipes(response.data.recipes);
                setFilteredRecipes(response.data.recipes);
                setLoading(false);
            })
            .catch(error => {
                console.error('Error fetching recipes:', error);
                setLoading(false);
            });
    }, []);

    // Debounced search filter
    useEffect(() => {
        const debouncedFilter = debounce((query) => {
            if (query.trim() === '') {
                setFilteredRecipes(recipes);
            } else {
                setFilteredRecipes(
                    recipes.filter(recipe =>
                        recipe.name.toLowerCase().includes(query.toLowerCase())
                    )
                );
            }
        }, 2000);

        debouncedFilter(query);

        return () => debouncedFilter.cancel();
    }, [query, recipes]);

    return (
        <Container className="mt-5 px-3">
            <h1 className="text-center mb-4">Recipe Finder</h1>

            <Form>
                <Form.Group controlId="search" className="mb-4">
                    <Form.Control
                        type="text"
                        placeholder="Search for a recipe..."
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                    />
                </Form.Group>
            </Form>

            {loading ? (
                <div className="text-center mt-5">
                    <Spinner animation="border" variant="primary" />
                </div>
            ) : filteredRecipes.length === 0 ? (
                <Alert variant="warning" className="text-center">
                    No recipes found.
                </Alert>
            ) : (
                <Row>
                    {filteredRecipes.map((recipe, index) => (
                        <Col key={index} xs={12} sm={6} md={4} className="mb-4">
                            <Card className="h-100 shadow-sm">
                                <div style={{ height: '200px', overflow: 'hidden' }}>
                                    <Card.Img
                                        variant="top"
                                        src={recipe.image}
                                        alt={recipe.name}
                                        style={{ objectFit: 'cover', width: '100%', height: '100%' }}
                                    />
                                </div>
                                <Card.Body className="d-flex flex-column">
                                    <Card.Title>{recipe.name}</Card.Title>
                                    <Card.Text className="flex-grow-1">
                                        {recipe.mealType}
                                    </Card.Text>

                                    <Link to={`/recipe/${recipe.id}`}>
                                        <Button variant="outline-dark"
                                            size="sm"
                                            className="mt-2 px-3 py-2 rounded-2 shadow-sm fw-semibold">View Details</Button>
                                    </Link>
                                </Card.Body>
                            </Card>
                        </Col>
                    ))}
                </Row>
            )
            }
        </Container >
    );
};

export default RecipeFinder;
