export const resolvers = {
    Query: {
        students: async (parent, args, { rdb }, info) => {
            return await rdb.query('SELECT * FROM student ORDER BY regno ASC').then(res => res.rows)
        },
        marks: async (parent, args, { ndb }, info) => {
            return await ndb.Mark.find().sort({ mid: 1 });
        },
        student: async (parent, args, { rdb }, info) => {
            return await rdb.query('SELECT * FROM student WHERE regno = $1', [args.regno]).then(res => res.rows[0]);
        },
        heads: async (parent, args, { rdb }, info) => {
            return await rdb.query('SELECT * FROM head ORDER BY hid ASC').then(res => res.rows);
        },
        grades: async (parent, args, { ndb }, info) => {
            return await ndb.Grade.find().sort({ gradeid: 1 });
        },
        head: async (parent, args, { rdb }, info) => {
            return await rdb.query('SELECT * FROM head WHERE hid = $1', [args.hid]).then(res => res.rows[0]);
        },
        grade: async (parent, args, { ndb }, info) => {
            return await ndb.Grade.findOne({ gradeid: args.gradeid });
        },
    }, 
    Student: {
        marks: async (parent, args, { ndb }, info) => {
            return await ndb.Mark.find({ regno: parent.regno });
        },
    },
    Mark: {
        student: async (parent, args, { rdb }, info) => {
            return await rdb.query('SELECT * FROM student WHERE regno = $1', [parent.regno]).then(res => res.rows[0]);
        },
        head: async (parent, args, { rdb }, info) => {
            return await rdb.query('SELECT * FROM head WHERE hid = $1', [parent.hid]).then(res => res.rows[0]);
        },
    },
    Mutation: {
        updateMark: async (parent, args, { ndb }, info) => {
            return await ndb.Mark.findOneAndUpdate(
                { mid: args.mid },
                {
                    $set: {
                        marks: args.mark
                    }
                }, 
                { new: true }
            );
        },
    }
}