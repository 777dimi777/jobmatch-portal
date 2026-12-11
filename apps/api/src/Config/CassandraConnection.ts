import cassandra from "cassandra-driver";


const con = new cassandra.Client({
        contactPoints: [process.env.CASSANDRA_CONNECTION ?? '127.0.0.1:9042'],
        localDataCenter: 'datacenter1',
        keyspace: 'app_data'
    });

export async function connectToCassandra(){
    try{
        await con.connect()
        return true
    }
    catch(err)
    {
        console.log(err)
        return false
    }
}


