<?php
class TodosController {
    private $pdo;

    public function __construct($pdo) {
        $this->pdo = $pdo;
    }

    private function getJsonInput() {
        return json_decode(file_get_contents('php://input'), true);
    }

    public function index() {
        $stmt = $this->pdo->query('SELECT * FROM todos ORDER BY id DESC');
        $todos = $stmt->fetchAll();

        echo json_encode(['data' => $todos]);
    }

    public function getData($user_id) {
        $stmt = $this->pdo->prepare('SELECT * FROM todos WHERE user_id = ? ORDER BY id DESC');
        $stmt->execute([$user_id]);
        $todo = $stmt->fetchAll();

        if (!$todo) {
            http_response_code(404);
            echo json_encode(['message' => 'Data not found!']);
            return;
        }

        echo json_encode(['data' => $todo]);
    }

    public function createData() {
        $data = $this->getJsonInput();

        if (empty($data['title']) || empty($data['user_id'])) {
            http_response_code(400);
            echo json_encode(['message' => 'title or user_id is required']);
            return;
        }

        $user_id = intval($data['user_id']);
        $title = trim($data['title']);

        $stmt = $this->pdo->prepare('INSERT INTO todos (user_id, title, is_completed) VALUES (?, ?, 0)');
        $stmt->execute([$user_id, $title]);

        http_response_code(201);
        echo json_encode([
            'message' => 'Successfully created todo',
            'data' => [
                'id' => $this->pdo->lastInsertId(),
                'user_id' => $user_id,
                'title' => $title,
                'is_completed' => 0
            ]
        ]);
    }

    public function updateData($id) {
        $data = $this->getJsonInput();

        $stmt = $this->pdo->prepare('SELECT * FROM todos WHERE id = ?');
        $stmt->execute([$id]);
        $todo = $stmt->fetch();

        if (!$todo) {
            http_response_code(404);
            echo json_encode(['message' => 'Data not found!']);
            return;
        }

        $title = isset($data['title']) ? trim($data['title']) : $todo['title'];
        $isCompleted = array_key_exists('is_completed', $data) ? (int) (bool) $data['is_completed'] : $todo['is_completed'];

        $stmt = $this->pdo->prepare('UPDATE todos SET title = ?, is_completed = ? WHERE id = ?');
        $stmt->execute([$title, $isCompleted, $id]);

        echo json_encode([
            'message' => 'Successfully Updated todo!',
            'data' => [
                'id' => $id,
                'user_id' => $todo['user_id'],
                'title' => $title,
                'is_completed' => $isCompleted
            ]
        ]);
    }

    public function deleteData($id) {
        $stmt = $this->pdo->prepare('SELECT id FROM todos WHERE id = ?');
        $stmt->execute([$id]);
        $todo = $stmt->fetch();

        if (!$todo) {
            http_response_code(404);
            echo json_encode(['message' => 'Data not found!']);
            return;
        }

        $stmt = $this->pdo->prepare('DELETE FROM todos WHERE id = ?');
        $stmt->execute([$id]);

        echo json_encode(['message' => 'Successfully deleted todo!']);
    }
}
