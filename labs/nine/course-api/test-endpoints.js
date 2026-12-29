// tests all the endpoints with sample data, run the server first then: npm run test:endpoints
const URL = `http://localhost:${process.env.PORT || 5000}/courses`;

const sampleCourses = [
    { title: 'Express for Beginners', description: 'Build your first API', instructor: 'Omar Ayman', price: 200, category: 'Web Development' },
    { title: 'Figma Basics', description: 'Design a mobile app', instructor: 'Sara Ali', price: 150, category: 'Design', enrolledStudents: 12 },
    { title: 'SEO 101', description: 'Get your website on google', instructor: 'Mona Adel', price: 0, category: 'Marketing' },
];

async function send(method, path, body) {
    const res = await fetch(URL + path, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: body && JSON.stringify(body),
    });
    const text = await res.text(); // 204 has no body so res.json() would crash
    return { status: res.status, data: text ? JSON.parse(text) : null };
}

function check(name, condition) {
    console.log(`${condition ? 'PASS' : 'FAIL'}: ${name}`);
    if (!condition) process.exitCode = 1;
}

async function runTests() {
    let res;
    const ids = [];

    // CREATE
    for (const course of sampleCourses) {
        res = await send('POST', '', course);
        check(`create ${course.title}`, res.status === 201 && res.data.title === course.title);
        check('enrolled students is 0 if not sent', res.data.enrolledStudents === (course.enrolledStudents || 0));
        ids.push(res.data._id);
    }
    res = await send('POST', '', { title: 'no price or anything' });
    check('create with missing fields gives 400', res.status === 400);

    // READ
    res = await send('GET', '');
    check('get all courses', res.status === 200 && ids.every((id) => res.data.some((course) => course._id === id)));
    res = await send('GET', `/${ids[1]}`);
    check('get one course', res.status === 200 && res.data.title === 'Figma Basics');
    res = await send('GET', '/123');
    check('get with a wrong id gives 400', res.status === 400);

    // UPDATE
    res = await send('PUT', `/${ids[0]}`, { price: 99, enrolledStudents: 5 });
    check('update price and students', res.status === 200 && res.data.price === 99 && res.data.enrolledStudents === 5);
    check('update keeps the other fields', res.data.title === 'Express for Beginners');
    res = await send('PUT', `/${ids[0]}`, { price: -5 });
    check('update with negative price gives 400', res.status === 400);

    // DELETE (also cleans up the sample data)
    for (const id of ids) {
        res = await send('DELETE', `/${id}`);
        check('delete course', res.status === 204);
    }

    // everything on a deleted course should be 404
    res = await send('GET', `/${ids[0]}`);
    check('get deleted course gives 404', res.status === 404);
    res = await send('PUT', `/${ids[0]}`, { price: 10 });
    check('update deleted course gives 404', res.status === 404);
    res = await send('PUT', `/${ids[0]}`);
    check('empty update on deleted course gives 404', res.status === 404);
    res = await send('DELETE', `/${ids[0]}`);
    check('delete deleted course gives 404', res.status === 404);
}

runTests();
