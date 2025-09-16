<?php

    session_start();
    header('Access-Control-Allow-Origin: *');
    require __DIR__ . '/../db/connection.php';

    $response = [
        'success' => false,
        'message' => "Login unsuccesfull",
        'user' => null
    ];

    $email = $_POST['email'] ?? null;
    $pwd = $_POST['password'] ?? null;

    if($email && $pwd){

        $stmt = $conn->prepare("SELECT email, password_hash, username FROM Users WHERE email = :email");
        $stmt->execute(['email' => $email]);
        $user = $stmt->fetchAll();

        if(count($user) > 1){
            $response['message'] = "Fatal: More than 1 user has this email!";
        } elseif(count($user) == 0){
            $response['message'] = "Error: No user was found with that email!";
        } else{
            $user = $user[0];
            if(password_verify($pwd, $user['password_hash'])){
                $_SESSION['username'] = $user['username'];
                $response['success'] = true;
                $response['message'] = "Login successfull!";
                $response['user'] = $user['username'];
            } else{
                $response['message'] = "Wrong password!";
            }
        }
    }

    header('Content-Type: apllication/json');
    echo json_encode($response);

?>